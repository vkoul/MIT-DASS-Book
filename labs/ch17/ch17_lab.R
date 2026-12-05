# STATUS: written, not executed (R not available when prepared).
#
# Chapter 17 lab: omitted variable bias, bad controls, robust and clustered standard errors.
#
# DATA: SYNTHETIC. Generated below from a known data-generating process (DGP), so every
# estimate can be compared with the true parameter. Not real data. Do not report any number
# here as a finding about a population.
#
# Base R only. lm() and its helpers come from the stats package that ships with R.
# Estimated time: 60-90 minutes.

set.seed(1717)  # deterministic: the same data every run

## ---- 0. Research question and estimand -------------------------------------------
# Research question: what is the partial effect of x on y when an unobserved-in-practice
# confounder z also affects y and is correlated with x?
# Estimand: beta1 in the long model  y = 1 + 2*x + 3*z + e.  True beta1 = 2.
# Estimator: OLS slope on x. Two versions: the short regression (z omitted) and the
# long regression (z included). Estimate both, then compare each with the truth.

## ---- 1. Prediction (write your answer before running the code) -------------------
# PREDICTION TASK. Before running Section 2, write down:
#   (a) whether the short-regression slope on x will be above 2, near 2, or below 2,
#   (b) the predicted short slope, using the formula  beta1 + beta2 * Cov(x,z)/Var(x)
#       with beta2 = 3 and Cov(x,z)/Var(x) = 0.5 (these are the DGP values).
#   (c) which of the two regressions you expect to be closer to beta1 = 2.
# Reveal and compare after Section 2.

## ---- 2. Generate the synthetic data ----------------------------------------------
n <- 5000
x <- rnorm(n)                         # Var(x) = 1
u <- rnorm(n, sd = sqrt(0.75))        # independent noise
z <- 0.5 * x + u                      # Cov(x, z) = 0.5, Var(z) = 0.25 + 0.75 = 1
e <- rnorm(n)                         # structural error, independent of x and z
y <- 1 + 2 * x + 3 * z + e            # TRUE: beta1 = 2 (holding z fixed), beta2 = 3

# Truth for this DGP:
true_beta1 <- 2
true_beta2 <- 3
true_delta <- 0.5                     # Cov(x,z)/Var(x)
true_short <- true_beta1 + true_beta2 * true_delta   # = 3.5

## ---- 3. Short and long regressions -----------------------------------------------
fit_short <- lm(y ~ x)
fit_long  <- lm(y ~ x + z)

cat("Short regression slope on x (z omitted):", round(coef(fit_short)["x"], 3), "\n")
cat("  Truth for the short slope:", true_short, "\n")
cat("Long regression slope on x (z included):", round(coef(fit_long)["x"], 3), "\n")
cat("  Truth for beta1:", true_beta1, "\n")

# Auxiliary regression: the delta in the OVB formula
fit_aux <- lm(z ~ x)
cat("Auxiliary slope delta (z on x):", round(coef(fit_aux)["x"], 3),
    " truth:", true_delta, "\n")

# Check the identity: short slope = beta1_hat + beta2_hat * delta_hat (exact in sample)
b1h <- coef(fit_long)["x"]
b2h <- coef(fit_long)["z"]
dh  <- coef(fit_aux)["x"]
cat("Sample identity check (should be ~0):", round(coef(fit_short)["x"] - (b1h + b2h * dh), 10), "\n")

## ---- 4. Computation: the bias and its sign --------------------------------------
bias_hat <- coef(fit_short)["x"] - true_beta1
cat("Estimated bias of the short slope:", round(bias_hat, 3),
    " predicted beta2*delta:", true_beta2 * true_delta, "\n")

## ---- 5. Diagnostic: is the functional form and the variance stable? -------------
# Residuals against fitted values from the long model. A fan shape signals heteroscedasticity;
# a curve signals a misspecified functional form. In this DGP both should be absent.
res_long <- resid(fit_long)
fit_vals <- fitted(fit_long)
cat("Correlation of |residual| with fitted value (should be near 0):",
    round(cor(abs(res_long), fit_vals), 3), "\n")

## ---- 6. Robust (HC0) and cluster-robust standard errors by hand ------------------
X <- model.matrix(fit_long)           # includes intercept, x, z
XtX_inv <- solve(t(X) %*% X)

# Classical SE for the x coefficient
sigma2_hat <- sum(res_long^2) / (n - ncol(X))
se_classic <- sqrt(sigma2_hat * XtX_inv[2, 2])

# HC0 sandwich
meat <- t(X) %*% (X * res_long^2)
V_hc0 <- XtX_inv %*% meat %*% XtX_inv
se_hc0 <- sqrt(V_hc0[2, 2])

cat("Classical SE for x:", round(se_classic, 4), "\n")
cat("HC0 SE for x:", round(se_hc0, 4), "\n")

# Heteroscedastic variant: redo the DGP with Var(e | x) = x^2 and compare SEs.
# (Here the classical SE should be too small, and HC0 should be close to the truth.)
set.seed(1718)
n2 <- 2000
x2 <- rnorm(n2)
e2 <- x2 * rnorm(n2)
y2 <- 1 + 2 * x2 + e2
fit2 <- lm(y2 ~ x2)
X2 <- model.matrix(fit2)
r2 <- resid(fit2)
XtX2_inv <- solve(t(X2) %*% X2)
se2_classic <- sqrt(sum(r2^2) / (n2 - 2) * XtX2_inv[2, 2])
V2_hc0 <- XtX2_inv %*% (t(X2) %*% (X2 * r2^2)) %*% XtX2_inv
se2_hc0 <- sqrt(V2_hc0[2, 2])
cat("Heteroscedastic DGP: classical SE", round(se2_classic, 4),
    " HC0 SE", round(se2_hc0, 4), "\n")
cat("Asymptotic prediction: true SD is sqrt(3) times the classical SE, about 1.73x\n")

# Cluster-robust SE with 100 clusters of 50 observations, cluster shocks in the error.
set.seed(1719)
G <- 100; m <- 50
cl <- rep(1:G, each = m)
xc <- rnorm(G * m)
shock <- rep(rnorm(G, sd = sqrt(0.2)), each = m)   # shared shock inside clusters
ec <- shock + rnorm(G * m, sd = sqrt(0.8))         # total error variance = 1
yc <- 1 + 2 * xc + ec
fitc <- lm(yc ~ xc)
Xc <- model.matrix(fitc)
rc <- resid(fitc)
XtXc_inv <- solve(t(Xc) %*% Xc)
meat_c <- matrix(0, 2, 2)
for (g in 1:G) {
  idx <- which(cl == g)
  sg <- t(Xc[idx, , drop = FALSE]) %*% rc[idx]
  meat_c <- meat_c + sg %*% t(sg)
}
V_cl <- XtXc_inv %*% meat_c %*% XtXc_inv
se_cl <- sqrt(V_cl[2, 2])
se_naive <- sqrt(sum(rc^2) / (G * m - 2) * XtXc_inv[2, 2])
cat("Clustered DGP: naive SE", round(se_naive, 4), " cluster-robust SE", round(se_cl, 4), "\n")
# Design effect note: the Moulton factor 1 + (m-1)*rho applies when the regressor is constant
# within clusters. Here x varies within clusters, so the naive-to-cluster ratio above is the
# relevant comparison, not the Moulton formula. Report the ratio and explain why it differs.

## ---- 7. Failure demonstration: a bad control (mediator) -------------------------
# Synthetic DGP: x affects y only through a mediator m. No direct effect of x.
# TRUE total effect of x on y = 2 * 1 = 2. TRUE direct effect of x (holding m) = 0.
set.seed(1720)
n3 <- 5000
x3 <- rnorm(n3)
m3 <- x3 + rnorm(n3)                   # x -> m
y3 <- 2 * m3 + rnorm(n3)               # m -> y, no direct x -> y path
total <- coef(lm(y3 ~ x3))["x3"]
adj   <- coef(lm(y3 ~ x3 + m3))["x3"]
cat("Total effect of x (no mediator control):", round(total, 3), " truth: 2\n")
cat("Coefficient on x after adding the mediator:", round(adj, 3), " truth for direct effect: 0\n")
cat("Lesson: the mediator control answers a different question.\n")

## ---- 8. Assessment block -------------------------------------------------------
# Complete these tasks in a fresh session. Answers are in your own notes, not in this file.
#
# A1. Change Cov(x,z) by setting z <- -0.5 * x + u (keep Var(z) = 1 by adjusting sd of u).
#     Predict the short slope before running. Verify the bias sign and size.
# A2. Vary n in {100, 1000, 10000} and report how the short and long slopes approach their
#     truths. Which slope converges to the wrong value, and why does more data not fix it?
# A3. In the heteroscedastic DGP, repeat 1000 simulations and compare the empirical SD of the
#     slope with the mean classical SE and the mean HC0 SE. Report the two ratios.
# A4. Add a collider c <- x + y + rnorm(n) to the first DGP and regress y on x and c.
#     Explain the change in the x coefficient.
# A5. Write a one-paragraph explanation of why R-squared cannot decide whether z belongs in
#     the model, using the numbers from Section 3.
