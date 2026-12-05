# STATUS: written, not executed (R not available when prepared).
# Module 18: Regression discontinuity. Base R only (no packages). Synthetic data.
# Independently authored companion lab. Not part of the official course materials.

set.seed(1818)

# ---- Research question and estimand -----------------------------------------
# Research question: does crossing a cutoff change an outcome Y?
# Running variable X, cutoff c = 0, treatment D = 1 if X >= 0 (sharp design).
# Estimand: tau = lim_{x -> 0+} E[Y | X = x] - lim_{x -> 0-} E[Y | X = x].
# In the synthetic data below the TRUE tau is 1.5.

# ---- Prediction (write it down before running anything below) ---------------
# With n = 2000, triangular kernel, and bandwidth h = 0.5, will the local linear
# estimate fall within 0.1 of 1.5? Write yes or no and one reason.
# Prediction: ____

# ---- Synthetic data-generating process --------------------------------------
n <- 2000
X <- runif(n, min = -1, max = 1)          # running variable, uniform on [-1, 1]
D <- as.numeric(X >= 0)                   # sharp treatment rule
m <- function(x) 1 + 0.5 * x + 0.8 * x^2  # smooth baseline, same on both sides
tau_true <- 1.5
Y <- m(X) + tau_true * D + rnorm(n, sd = 0.5)

# ---- Computation: weighted least squares intercept (closed form) ------------
# For weights w, the intercept a of the fit y ~ a + b x is
#   a = (S2 * T0 - S1 * T1) / (S0 * S2 - S1^2),
# where S_k = sum(w * x^k) and T_k = sum(w * x^k * y).
wls_intercept <- function(x, y, w) {
  S0 <- sum(w)
  S1 <- sum(w * x)
  S2 <- sum(w * x^2)
  T0 <- sum(w * y)
  T1 <- sum(w * x * y)
  (S2 * T0 - S1 * T1) / (S0 * S2 - S1^2)
}

# Local linear RD estimate: fit a line on each side within |x - c| <= h,
# then return the difference of the two intercepts at the cutoff.
rd_local_linear <- function(x, y, h, c = 0, kernel = "triangular") {
  u <- x - c
  keep <- abs(u) <= h
  u <- u[keep]
  y <- y[keep]
  w <- if (kernel == "triangular") 1 - abs(u) / h else rep(1, length(u))
  right <- u >= 0
  a_plus <- wls_intercept(u[right], y[right], w[right])
  a_minus <- wls_intercept(u[!right], y[!right], w[!right])
  a_plus - a_minus
}

# ---- Main estimate against the truth ----------------------------------------
est <- rd_local_linear(X, Y, h = 0.5)
cat("True tau:", tau_true, "  Estimate (h = 0.5):", round(est, 3), "\n")
cat("Was your prediction right?\n")

# ---- Bandwidth sensitivity ----------------------------------------------------
cat("\nBandwidth sensitivity (triangular kernel):\n")
for (h in c(0.1, 0.25, 0.5, 0.75, 1)) {
  cat(sprintf("  h = %.2f   estimate = %.3f   truth = %.1f\n",
              h, rd_local_linear(X, Y, h), tau_true))
}

# Replications at h = 0.5 to see the sampling spread and the average bias.
R <- 500
ests <- numeric(R)
for (r in seq_len(R)) {
  X_r <- runif(n, min = -1, max = 1)
  D_r <- as.numeric(X_r >= 0)
  Y_r <- m(X_r) + tau_true * D_r + rnorm(n, sd = 0.5)
  ests[r] <- rd_local_linear(X_r, Y_r, h = 0.5)
}
cat("\nOver", R, "replications at h = 0.5:\n")
cat("  mean estimate:", round(mean(ests), 3), " (truth 1.5)\n")
cat("  sd of estimates:", round(sd(ests), 3), "\n")

# ---- Diagnostic 1: density of the running variable near the cutoff ----------
# Under no manipulation the counts just below and just above should be similar.
cat("\nCount in [-0.1, 0):", sum(X >= -0.1 & X < 0),
    "   Count in [0, 0.1]:", sum(X >= 0 & X <= 0.1), "\n")
cat("Expected count per side for a uniform density: about",
    round(n * 0.1 / 2, 1), "\n")

# ---- Diagnostic 2: placebo cutoff -------------------------------------------
# The mean curve has no jump at c = 0.5, so the placebo estimate should be near 0.
placebo <- rd_local_linear(X, Y, h = 0.5, c = 0.5)
cat("Placebo cutoff c = 0.5 (truth 0):", round(placebo, 3), "\n")

# ---- Failure demonstration: manipulation of the running variable -------------
# Some units just below the cutoff (X in [-0.2, 0)) move up by 0.2 with probability 0.6.
# The moved units are also more able (ability = 0.5), so sorting is related to outcomes.
X_m <- X
idx <- which(X >= -0.2 & X < 0)
pushed <- idx[runif(length(idx)) < 0.6]
X_m[pushed] <- X_m[pushed] + 0.2
ability <- rep(0, n)
ability[pushed] <- 0.5
D_m <- as.numeric(X_m >= 0)
Y_m <- m(X_m) + tau_true * D_m + ability + rnorm(n, sd = 0.5)

est_manip <- rd_local_linear(X_m, Y_m, h = 0.5)
cat("\nManipulated data: estimate =", round(est_manip, 3),
    " truth =", tau_true, " bias =", round(est_manip - tau_true, 3), "\n")
cat("Density check after manipulation: count in [-0.1, 0):",
    sum(X_m >= -0.1 & X_m < 0), " count in [0, 0.1]:",
    sum(X_m >= 0 & X_m <= 0.1), "\n")

# ---- Assessment tasks -------------------------------------------------------
# 1. Compare your prediction with the output of the main estimate. Explain the gap.
# 2. Using the bandwidth table, which h gives the estimate closest to the truth in
#    this single run? Is that the same as the h with the smallest sampling spread?
#    Explain the bias-variance trade-off in one paragraph.
# 3. The placebo estimate should be near zero. Why would a large placebo estimate
#    point to a problem with the design rather than with the true effect?
# 4. In the manipulation block, which direction is the bias, and why? Which
#    assumption from the chapter is broken, and which diagnostic reveals it?
# 5. Change the DGP so m has a jump at 0.5 too, and explain how the placebo test
#    then behaves. What does this tell you about what a placebo check can and
#    cannot prove?
