# STATUS: written, not executed (R not available when prepared).
#
# Chapter 13 lab: confidence intervals, hypothesis tests and power.
# Independently authored. Aligned to the official course topic (lecture 13).
# The lecture slides are not reproduced here. Base R only; no packages.
#
# ALL DATA BELOW ARE SYNTHETIC. We generate them from a known process so that
# the true parameters are known and every answer can be checked against truth.

set.seed(2026)

# ---------------------------------------------------------------------------
# Research question and estimand
# ---------------------------------------------------------------------------
# Question: is the mean time to pack an order different from the 10 minutes in
#           the operations manual?
# Estimand: mu, the population mean packing time (minutes), over all jobs.
# Estimator: Xbar = mean(x) and S = sd(x) from a random sample of n jobs.
# Estimate:  the numbers produced from one sample.
#
# Data-generating process (DGP): X_i ~ Normal(mu = 10.5, sd = 3), i.i.d.
# TRUE mu = 10.5 minutes. The manual's value 10 is therefore FALSE here, so a
# good test should usually reject it when n is large enough.

TRUE_MU <- 10.5
TRUE_SIGMA <- 3
MANUAL_MU <- 10
n <- 25

x <- rnorm(n, mean = TRUE_MU, sd = TRUE_SIGMA)

# ---------------------------------------------------------------------------
# Prediction (write your answer before running the code below)
# ---------------------------------------------------------------------------
# PREDICT: (a) Will the 95% t-interval contain TRUE_MU = 10.5 for this sample?
#          (b) Will the two-sided t test reject H0: mu = 10 at the 5% level?
#          (c) Out of 100 repeated samples, how many 95% intervals contain 10.5?
#          Write your guesses in a comment or on paper.

# ---------------------------------------------------------------------------
# Computation: t-based confidence interval
# ---------------------------------------------------------------------------
xbar <- mean(x)
s <- sd(x)
se <- s / sqrt(n)
tcrit <- qt(0.975, df = n - 1)
ci <- xbar + c(-1, 1) * tcrit * se

cat("Sample mean:", round(xbar, 3), " sd:", round(s, 3), " SE:", round(se, 3), "\n")
cat("t critical value (df = 24):", round(tcrit, 4), "\n")
cat("95% CI:", round(ci, 3), "\n")
cat("Truth mu =", TRUE_MU, " inside CI?", TRUE_MU >= ci[1] && TRUE_MU <= ci[2], "\n\n")

# ---------------------------------------------------------------------------
# Hypothesis test of the manual's value, two-sided
# ---------------------------------------------------------------------------
tobs <- (xbar - MANUAL_MU) / se
pval <- 2 * pt(-abs(tobs), df = n - 1)
cat("t statistic for H0: mu = 10:", round(tobs, 3), "\n")
cat("two-sided p-value:", round(pval, 4), "\n")
cat("Does the CI exclude 10? ", !(MANUAL_MU >= ci[1] && MANUAL_MU <= ci[2]),
    " ; does p < 0.05? ", pval < 0.05, "\n")
cat("Duality check (should be TRUE):",
    (pval < 0.05) == !(MANUAL_MU >= ci[1] && MANUAL_MU <= ci[2]), "\n\n")

# Cross-check with the built-in t.test (same numbers should appear).
tt <- t.test(x, mu = MANUAL_MU)
cat("t.test p-value:", round(tt$p.value, 4), " CI:", round(tt$conf.int, 3), "\n\n")

# ---------------------------------------------------------------------------
# Coverage by simulation (we know the truth, so we can count misses)
# ---------------------------------------------------------------------------
# Repeat the sampling 10,000 times with the same DGP, count how often the
# t-interval contains TRUE_MU, and compare with the nominal 0.95.
# Also count the coverage of the WRONG interval that uses 1.96 instead of t.

reps <- 10000
covers_t <- logical(reps)
covers_z <- logical(reps)
for (r in seq_len(reps)) {
  y <- rnorm(n, mean = TRUE_MU, sd = TRUE_SIGMA)
  ybar <- mean(y)
  ehalf <- sd(y) / sqrt(n)
  covers_t[r] <- abs(ybar - TRUE_MU) <= qt(0.975, n - 1) * ehalf
  covers_z[r] <- abs(ybar - TRUE_MU) <= 1.96 * ehalf
}
cat("Coverage, t critical value:", round(mean(covers_t), 4), " (nominal 0.95)\n")
cat("Coverage, z critical value 1.96:", round(mean(covers_z), 4), " (too low for n = 25)\n\n")

# ---------------------------------------------------------------------------
# Power and sample size for a z test with known sigma (synthetic design)
# ---------------------------------------------------------------------------
# Design: sigma = 2, alpha = 0.05 two-sided, H0: mu = 0.
# Power(delta) = P(|Xbar| > c) with c = 1.96 * sigma / sqrt(n).
power_z <- function(delta, sigma, n, alpha = 0.05) {
  zc <- qnorm(1 - alpha / 2)
  c_crit <- zc * sigma / sqrt(n)
  (1 - pnorm((c_crit - delta) / (sigma / sqrt(n)))) +
    pnorm((-c_crit - delta) / (sigma / sqrt(n)))
}

# PREDICT before running: will power at delta = 1, n = 16 be above or below 0.5?
cat("Power at delta = 1, n = 16, sigma = 2:", round(power_z(1, 2, 16), 4), "\n")
cat("Power at delta = 1.4, n = 16:", round(power_z(1.4, 2, 16), 4), "\n")

# Minimum detectable effect at 80% power (approximate formula, then check).
mde <- (qnorm(0.975) + qnorm(0.8)) * 2 / sqrt(16)
cat("Approximate MDE at 80% power, n = 16:", round(mde, 3), "\n")

# Smallest n with power >= 0.80 for delta = 1.
ns <- 2:200
pw <- sapply(ns, function(k) power_z(1, 2, k))
n_needed <- ns[which(pw >= 0.8)[1]]
cat("Smallest n for 80% power at delta = 1:", n_needed,
    " (power at n-1:", round(pw[which(ns == n_needed) - 1], 4), ")\n\n")

# ---------------------------------------------------------------------------
# Diagnostic: is the normal assumption reasonable here?
# ---------------------------------------------------------------------------
# For a normal sample, the standardized residuals should look roughly normal.
# Use a QQ plot in an interactive session. Here we report a numeric summary:
z_resid <- (x - mean(x)) / sd(x)
cat("Sample skewness proxy (should be near 0):",
    round(mean(z_resid^3), 3), "\n\n")

# ---------------------------------------------------------------------------
# Failure demonstration: optional stopping
# ---------------------------------------------------------------------------
# DGP with NO effect: X_i ~ Normal(0, 1). Known sigma = 1.
# Single pre-specified look at n = 100 versus 20 looks (n = 5, 10, ..., 100),
# stopping at the first |z| > 1.96.
reps2 <- 10000
single <- logical(reps2)
peeking <- logical(reps2)
for (r in seq_len(reps2)) {
  y <- rnorm(100)
  single[r] <- abs(sqrt(100) * mean(y)) > 1.96
  hit <- FALSE
  for (k in seq(5, 100, by = 5)) {
    if (abs(sqrt(k) * mean(y[1:k])) > 1.96) {
      hit <- TRUE
      break
    }
  }
  peeking[r] <- hit
}
cat("False positive rate, single look:", round(mean(single), 4), " (nominal 0.05)\n")
cat("False positive rate, 20 looks:", round(mean(peeking), 4), "\n\n")

# ---------------------------------------------------------------------------
# Assessment block (answer each task; print your answer next to the truth)
# ---------------------------------------------------------------------------
# Task 1. Re-run the first section with set.seed(1) and report whether the CI
#         contains TRUE_MU. Then explain why one run is not evidence of coverage.
# Task 2. Change n to 100. Predict how the width of the CI changes (factor of
#         roughly 1/sqrt(4) = 0.5). Verify with diff(ci) and comment.
# Task 3. Using power_z, find the sample size for 90% power at delta = 1, sigma = 2.
# Task 4. Set MANUAL_MU to TRUE_MU and count how often the test rejects over
#         2000 new samples. Compare the rejection rate with alpha = 0.05.
# Task 5. Write one paragraph, in plain words, stating what 95% coverage does and
#         does not mean, and what the p-value of 0.51 in the chapter means.
