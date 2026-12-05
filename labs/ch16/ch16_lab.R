# Chapter 16 lab: the linear model and multiple regression, on a synthetic dataset
#
# STATUS: written, not executed (R not available when prepared).
#
# Base R only: lm(), confint(), resid(), cor(), solve(). No add-on packages.
# Data: SYNTHETIC. Generated below from a known data-generating process (DGP),
# so every estimate can be compared with the true coefficients. Nothing here is a
# finding about any real population.
#
# Estimated time: 60-90 minutes.

set.seed(2026)  # deterministic: the same data every run

## ---- 1. Research question, estimand and DGP -------------------------------
# Research question: how does y change with x1 when x2 is held fixed?
# Estimand: beta1 in the population model y = beta0 + beta1*x1 + beta2*x2 + eps.
# DGP (SYNTHETIC):
#   x1  ~ N(0, 1)
#   x2  = 0.6*x1 + N(0, 1)          # x2 is correlated with x1
#   eps ~ N(0, 1), independent of x1 and x2 (exogeneity holds by construction)
#   y   = 1 + 2*x1 - 1*x2 + eps
# True values: beta0 = 1, beta1 = 2, beta2 = -1, sigma = 1.

n <- 500
x1 <- rnorm(n)
x2 <- 0.6 * x1 + rnorm(n)
eps <- rnorm(n)
y <- 1 + 2 * x1 - 1 * x2 + eps
dat <- data.frame(y = y, x1 = x1, x2 = x2)

## ---- 2. Check the data before modelling ----------------------------------
str(dat)
cat("sample correlation of x1 and x2:", round(cor(x1, x2), 3), "\n")
cat("population correlation is 0.6 / sqrt(1.36) =", round(0.6 / sqrt(1.36), 3), "\n")
# Task A: PREDICTION (write it down before you run the next lines).
# Regress y on x1 alone. Is the slope near 2, near 1.4, or near 0?
# Hint: the simple slope equals beta1 + beta2 * (slope of x2 on x1) = 2 + (-1)(0.6).
# Then compare your prediction with the output of the next line.
simple_fit <- lm(y ~ x1, data = dat)
print(coef(simple_fit))

## ---- 3. OLS by hand (normal equations) and with lm() ---------------------
X <- cbind(1, x1, x2)                       # design matrix with intercept
b_hand <- solve(t(X) %*% X, t(X) %*% y)     # solve X'X b = X'y
fit <- lm(y ~ x1 + x2, data = dat)
print(cbind(hand = as.vector(b_hand), lm = as.vector(coef(fit))))
cat("max |hand - lm|:", max(abs(as.vector(b_hand) - coef(fit))), "\n")
cat("truth: beta0 = 1, beta1 = 2, beta2 = -1\n")
# Task B: explain in one sentence why solve(t(X) %*% X, t(X) %*% y) fails if
# x2 is replaced by 2*x2 in the design (try it and read the error).

## ---- 4. Frisch-Waugh-Lovell check ---------------------------------------
# Partial out (x2 plus intercept) from x1 and from y, then regress residual on residual.
r_x1 <- resid(lm(x1 ~ x2))
r_y  <- resid(lm(y ~ x2))
fwl_slope <- sum(r_x1 * r_y) / sum(r_x1 * r_x1)
cat("FWL slope on x1:", fwl_slope, "\n")
cat("lm() coefficient on x1:", coef(fit)["x1"], "\n")
# Task C: confirm that the two numbers agree to about 1e-10. Then explain, in words,
# why the FWL slope differs from the simple slope in Task A.

## ---- 5. Classical standard errors, intervals and coverage --------------
print(summary(fit)$coefficients)
print(confint(fit, level = 0.95))
# Task D: is 2 inside the 95% interval for beta1 in this sample? Check the value in the output.

# Coverage over repeated samples. Each replication draws a new dataset from the same DGP.
reps <- 500
covered <- logical(reps)
for (r in seq_len(reps)) {
  x1r <- rnorm(n)
  x2r <- 0.6 * x1r + rnorm(n)
  yr <- 1 + 2 * x1r - 1 * x2r + rnorm(n)
  fr <- lm(yr ~ x1r + x2r)
  ci <- confint(fr, "x1r", level = 0.95)
  covered[r] <- ci[1] <= 2 & 2 <= ci[2]
}
cat("coverage of nominal 95% intervals for beta1:", mean(covered), "\n")
# Task E: the coverage should be close to 0.95. Re-run with n = 30 and n = 2000.
# Which sample size gives coverage closest to 0.95, and why would n = 30 be less reliable?

## ---- 6. Collinearity: VIF by hand ----------------------------------------
# VIF for x1 = 1 / (1 - R^2), where R^2 comes from regressing x1 on the other regressors.
r2_x1_on_x2 <- summary(lm(x1 ~ x2))$r.squared
vif_x1 <- 1 / (1 - r2_x1_on_x2)
cat("R^2 of x1 on x2:", r2_x1_on_x2, " VIF for x1:", vif_x1, "\n")
# Population values: Var(x2) = 1.36 and Cov(x1, x2) = 0.6, so R^2 of x1 on x2 = 0.36 / 1.36 and
# the population VIF = 1 / (1 - 0.36 / 1.36).
cat("population VIF for x1:", 1 / (1 - 0.36 / 1.36), "\n")
# Task F: compute the classical variance of b1 as sigma2_hat * VIF / Sxx, where Sxx = sum((x1 - mean(x1))^2),
# and check that its square root matches the Std. Error printed by summary(fit).

## ---- 7. Failure demonstration: heteroskedastic errors --------------------
# The error standard deviation now grows with |x1|. Coefficients remain consistent,
# but the classical standard error is no longer valid.
y_h <- 1 + 2 * x1 - 1 * x2 + rnorm(n, sd = 0.5 + abs(x1))
fit_h <- lm(y_h ~ x1 + x2)
cat("classical SE for beta1:", summary(fit_h)$coefficients["x1", "Std. Error"], "\n")

# Heteroskedasticity-robust (HC0) variance by hand: (X'X)^{-1} X' diag(e^2) X (X'X)^{-1}
Xh <- cbind(1, x1, x2)
bread <- solve(t(Xh) %*% Xh)
e_h <- resid(fit_h)
meat <- t(Xh) %*% (Xh * e_h^2)                 # row i of Xh multiplied by e_h[i]^2
V_hc0 <- bread %*% meat %*% bread
cat("HC0 SE for beta1:", sqrt(V_hc0[2, 2]), "\n")
# Task G: the residual-versus-fitted plot should show a funnel shape. Make it and describe it.
plot(fitted(fit_h), resid(fit_h), main = "Residuals vs fitted (heteroskedastic DGP)",
     xlab = "fitted value", ylab = "residual")
abline(h = 0, lty = 2)

## ---- 8. Research memo (fill in) ------------------------------------------
# Finding 1 (supported): the coefficient on x1 is the change in fitted y with x1 holding x2 fixed.
#                        In this synthetic DGP it is near 2, and the interval covers 2 in this sample.
# Finding 2 (supported): the simple slope differs from the partial coefficient because x2 is related to x1.
# Limitation 1: the DGP is synthetic and has exogeneity by construction; real data may not.
# Limitation 2: the classical standard error is wrong under heteroskedasticity (Section 7).
# Causal caution: this lab has no design that identifies a causal effect of x1 on y.
# Follow-up question: ...

## ---- 9. Assessment -------------------------------------------------------
# (a) Derive the normal equations from S(b) = (y - Xb)'(y - Xb), and show each step.
# (b) For the 4-point example in the chapter (x1 = 1,2,3,4; x2 = 1,0,1,0; y = 2,3,5,7), check
#     that b = (-0.25, 1.75, 0.25) and that the residuals are (0.25, -0.25, -0.25, 0.25).
# (c) Predict how the coverage in Section 5 changes if the error sd is doubled. Then check.
# (d) Analyse a fresh dataset (your own) and justify each modelling choice, including what you
#     do NOT claim causally.

# Session information for the reproducibility appendix:
sessionInfo()
