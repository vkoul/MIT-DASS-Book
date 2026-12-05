# STATUS: written, not executed (R not available when prepared).
#
# Chapter 19 lab: Endogeneity and Instrumental Variables
# Base R only. No packages.
#
# All data are SYNTHETIC, generated from a known data-generating process (DGP):
#   z ~ N(0,1)             instrument
#   u ~ N(0,1)             structural error (contains unobserved "ability")
#   v ~ N(0,1)             first-stage noise
#   x = 1.0 * z + 0.8 * u + v     endogenous regressor (Cov(x,u) = 0.8, nonzero)
#   y = 0.5 * x + u               outcome; TRUE causal slope beta1 = 0.5
#
# Research question: what is the causal effect of x on y when x is endogenous?
# Estimand: beta1 = 0.5 (known here because we generated the data).
# Estimators: OLS and IV (= 2SLS with one instrument).
#
# PREDICTION (write your answer before running the code):
#   Will the OLS slope be above or below 0.5? By how much, approximately?
#   Hint: the probability limit is beta1 + Cov(x,u)/Var(x).
#   Here Cov(x,u) = 0.8 and Var(x) = 1 + 0.64 + 1 = 2.64. Compute the limit
#   yourself before reading the printed output.

set.seed(19)

n <- 2000
z <- rnorm(n)
u <- rnorm(n)
v <- rnorm(n)
x <- 1.0 * z + 0.8 * u + v
y <- 0.5 * x + u
beta_true <- 0.5

# Theoretical OLS probability limit for this DGP
var_x_theory <- 1.0^2 + 0.8^2 + 1
plim_ols_theory <- beta_true + 0.8 / var_x_theory

# ---- Computation 1: OLS (biased under endogeneity) ----
fit_ols <- lm(y ~ x)
b_ols <- coef(fit_ols)[2]

# ---- Computation 2: IV as a covariance ratio ----
b_iv <- cov(z, y) / cov(z, x)

# ---- Computation 3: 2SLS by hand ----
stage1 <- lm(x ~ z)
xhat <- fitted(stage1)
stage2 <- lm(y ~ xhat)
b_2sls <- coef(stage2)[2]

# Correct standard error for the IV / 2SLS slope, using residuals built from the
# ACTUAL x (the second-stage lm() standard error uses fitted x and is wrong).
zc <- z - mean(z)
S_zx <- sum(zc * (x - mean(x)))
S_zy <- sum(zc * (y - mean(y)))
b_iv_direct <- S_zy / S_zx
a_iv <- mean(y) - b_iv_direct * mean(x)
e_iv <- y - a_iv - b_iv_direct * x
sigma2_iv <- sum(e_iv^2) / (n - 2)
se_iv <- sqrt(sigma2_iv * sum(zc^2) / S_zx^2)

cat("\n==== Estimates (true beta1 = 0.5) ====\n")
cat(sprintf("OLS slope              : %.4f   (theory plim %.4f)\n", b_ols, plim_ols_theory))
cat(sprintf("IV slope (cov ratio)   : %.4f\n", b_iv))
cat(sprintf("2SLS slope (two lm)    : %.4f\n", b_2sls))
cat(sprintf("IV slope (direct sums) : %.4f  (should equal the two lines above)\n", b_iv_direct))
cat(sprintf("IV standard error      : %.4f\n", se_iv))
cat(sprintf("IV 95%% CI              : [%.4f, %.4f]\n", b_iv_direct - 1.96 * se_iv, b_iv_direct + 1.96 * se_iv))

# ---- Diagnostic 1: first-stage F (relevance) ----
F_first <- summary(stage1)$fstatistic[1]
cat(sprintf("\nFirst-stage F       : %.1f  (rule of thumb: below about 10 is weak)\n", F_first))

# ---- Diagnostic 2: endogeneity check (control function) ----
# If x is exogenous, the first-stage residual adds nothing to the outcome equation.
vhat <- resid(stage1)
fit_cf <- lm(y ~ x + vhat)
cat("\nControl-function check: coefficient on first-stage residual (vhat)\n")
print(round(summary(fit_cf)$coefficients["vhat", ], 4))
cat("A clearly nonzero coefficient on vhat is evidence that x is endogenous.\n")

# ---- Failure demonstration: weak instrument ----
# Same DGP, but the first-stage slope pi is small. Compare the spread of IV estimates.
simulate_iv <- function(pi_1, n_obs, reps) {
  est <- numeric(reps)
  Fs <- numeric(reps)
  for (r in seq_len(reps)) {
    zz <- rnorm(n_obs)
    uu <- rnorm(n_obs)
    vv <- rnorm(n_obs)
    xx <- pi_1 * zz + 0.8 * uu + vv
    yy <- 0.5 * xx + uu
    est[r] <- cov(zz, yy) / cov(zz, xx)
    Fs[r] <- summary(lm(xx ~ zz))$fstatistic[1]
  }
  list(est = est, F = Fs)
}

set.seed(1919)
strong <- simulate_iv(pi_1 = 1.0, n_obs = 400, reps = 500)
weak <- simulate_iv(pi_1 = 0.1, n_obs = 400, reps = 500)

cat("\n==== Weak-instrument demonstration (n = 400, 500 replications) ====\n")
cat(sprintf("Strong instrument (pi=1.0): median IV %.3f, IQR %.3f, mean first-stage F %.1f\n",
            median(strong$est), IQR(strong$est), mean(strong$F)))
cat(sprintf("Weak instrument  (pi=0.1): median IV %.3f, IQR %.3f, mean first-stage F %.1f\n",
            median(weak$est), IQR(weak$est), mean(weak$F)))
cat(sprintf("Ratio of IQRs (weak / strong): %.1f\n", IQR(weak$est) / IQR(strong$est)))
cat("Truth is 0.5. Note how much wider and less stable the weak-instrument estimates are.\n")

# ---- Assessment tasks ----
# Task 1. Change the DGP so the 0.8 becomes 0.0 (no endogeneity). Predict first
#         whether OLS and IV now agree. Rerun and compare.
# Task 2. Using the printed first-stage F, decide whether the strong design in
#         this file is strong. Explain in one sentence what the F tells you
#         and what it does not tell you about exclusion.
# Task 3. Write down the probability limit of the IV estimator under the DGP
#         above (it is beta1 = 0.5). Explain why the weak-instrument simulation
#         does not contradict this.
# Task 4. Replace the 2SLS-by-two-lm standard error with the direct se_iv
#         formula and check that the two numbers disagree. Explain why.
# Task 5. Make exclusion FAIL: add a term 0.3 * z to y. Show that IV is now
#         biased, and explain why no first-stage diagnostic reveals this.
