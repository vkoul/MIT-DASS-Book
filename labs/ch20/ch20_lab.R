# STATUS: written, not executed (R not available when prepared).
#
# Chapter 20 lab: Experimental Design (independently authored; synthetic data only).
#
# Data-generating process (DGP), stated before any analysis:
#   n = 200 students, 100 per arm, randomized by simple random assignment.
#   Baseline score:  X_i ~ N(0, 1)                    (measured before treatment)
#   Outcome:         Y_i = 50 + TRUE_EFFECT * D_i + 0.6 * X_i + e_i,   e_i ~ N(0, sd = 8)
#   so the marginal outcome SD is sqrt(0.6^2 + 8^2) about 8.02 and the
#   correlation between X and Y is about 0.6 / 8.02 = 0.075 (a weak baseline).
#   TRUE_EFFECT = 4 (the estimand: average treatment effect, ATE).
#
# To keep the lab self-contained we also use a stronger baseline for the
# variance-reduction task, described where it is used.

set.seed(20260)

# ---------------------------------------------------------------------------
# 0. Research question and estimand
# ---------------------------------------------------------------------------
# Research question: does a reminder text raise the wellbeing score?
# Estimand: tau = E[Y(1) - Y(0)], the population average treatment effect.
# Estimator: difference in sample means between arms.

TRUE_EFFECT <- 4
SIGMA_E     <- 8      # residual SD
N_PER_ARM   <- 100

# ---------------------------------------------------------------------------
# 1. Prediction (write your answer as a comment BEFORE running the code below)
# ---------------------------------------------------------------------------
# PREDICTION: With 100 per arm, residual SD 8 and true effect 4, I expect the
# chance of a significant two-sided result at alpha = 0.05 to be about:
#   ____   (write a number between 0 and 1)
# Also predict: the MDE at 80% power is about ____ points.

# ---------------------------------------------------------------------------
# 2. Simulate one experiment and estimate the effect
# ---------------------------------------------------------------------------
simulate_trial <- function(n_per_arm, effect, sd_e, rho_x = 0.6, sd_y = NULL) {
  n <- 2 * n_per_arm
  d <- rep(c(0, 1), each = n_per_arm)
  x <- rnorm(n)
  e <- rnorm(n, sd = sd_e)
  y <- 50 + effect * d + rho_x * x + e
  data.frame(y = y, d = d, x = x)
}

dat <- simulate_trial(N_PER_ARM, TRUE_EFFECT, SIGMA_E)

# Estimand estimate: difference in means (the estimator)
est_diff <- mean(dat$y[dat$d == 1]) - mean(dat$y[dat$d == 0])
cat("Estimate of ATE (difference in means):", round(est_diff, 3),
    "  | truth:", TRUE_EFFECT, "\n")

# ---------------------------------------------------------------------------
# 3. Analytic MDE and sample size, printed next to the simulated truth
# ---------------------------------------------------------------------------
z_sum <- qnorm(0.975) + qnorm(0.80)            # about 2.802
se_100 <- SIGMA_E * sqrt(1 / N_PER_ARM + 1 / N_PER_ARM)
mde_100 <- z_sum * se_100
cat("Analytic MDE at 100 per arm (SD 8, 80% power):", round(mde_100, 2), "\n")

# Sample size per arm for a 4-point effect with SD 8
n_needed <- ceiling(2 * SIGMA_E^2 * z_sum^2 / TRUE_EFFECT^2)
cat("Sample size per arm for effect 4 at 80% power:", n_needed, "\n")

# ---------------------------------------------------------------------------
# 4. Power: analytic versus simulation
# ---------------------------------------------------------------------------
power_analytic <- pnorm(TRUE_EFFECT / se_100 - qnorm(0.975))

sim_power <- function(n_per_arm, effect, sd_e, reps = 2000) {
  hits <- logical(reps)
  for (r in seq_len(reps)) {
    dd <- simulate_trial(n_per_arm, effect, sd_e)
    tt <- t.test(y ~ d, data = dd, var.equal = TRUE)
    hits[r] <- tt$p.value < 0.05
  }
  mean(hits)
}

power_sim <- sim_power(N_PER_ARM, TRUE_EFFECT, SIGMA_E, reps = 2000)
cat("Power: analytic", round(power_analytic, 3),
    " simulated", round(power_sim, 3),
    " (Monte Carlo SE about", round(sqrt(0.8 * 0.2 / 2000), 3), ")\n")

# ---------------------------------------------------------------------------
# 5. Diagnostic: balance on the baseline covariate
# ---------------------------------------------------------------------------
# A randomized experiment should show balance in pre-treatment covariates
# up to chance. Here the standardized difference should be near 0.
std_diff_x <- (mean(dat$x[dat$d == 1]) - mean(dat$x[dat$d == 0])) /
  sqrt((var(dat$x[dat$d == 1]) + var(dat$x[dat$d == 0])) / 2)
cat("Standardized baseline difference (should be near 0):", round(std_diff_x, 3), "\n")

# ---------------------------------------------------------------------------
# 6. Variance reduction from baseline adjustment (ANCOVA)
# ---------------------------------------------------------------------------
# Here the baseline correlates strongly with the outcome, rho = 0.6, so the
# theory says the variance ratio is about 1 - 0.6^2 = 0.64.
sim_var_ratio <- function(reps = 2000) {
  est_plain <- numeric(reps)
  est_adj   <- numeric(reps)
  for (r in seq_len(reps)) {
    # Strong-baseline DGP for this task only: Y = 0.6 X + e, e ~ N(0, 0.8^2),
    # so Var(Y) = 1 and corr(X, Y) = 0.6. True effect is 0 here, so the
    # variance of each estimator across replications is what matters.
    dd <- simulate_trial(N_PER_ARM, 0, SIGMA_E)
    dd$y <- 0.6 * dd$x + rnorm(nrow(dd), sd = 0.8)
    est_plain[r] <- mean(dd$y[dd$d == 1]) - mean(dd$y[dd$d == 0])
    fit <- lm(y ~ d + x, data = dd)
    est_adj[r] <- coef(fit)["d"]
  }
  var(est_adj) / var(est_plain)
}
ratio_sim <- sim_var_ratio(reps = 2000)
cat("Variance ratio (ANCOVA / difference in means): simulated",
    round(ratio_sim, 3), " theory about", round(1 - 0.6^2, 3), "\n")

# ---------------------------------------------------------------------------
# 7. Failure demonstration: clustering ignored (true effect = 0)
# ---------------------------------------------------------------------------
# 50 floors of 20 students, ICC = 0.05. Treatment is randomized by floor.
# Naive analysis treats 1000 students as independent; the correct analysis
# uses one mean per floor.
sim_cluster <- function(n_clusters = 50, m = 20, icc = 0.05, effect = 0) {
  floor_id <- rep(seq_len(n_clusters), each = m)
  d_floor  <- rep(sample(rep(c(0, 1), each = n_clusters / 2)), each = m)
  sd_b <- sqrt(icc)              # between-floor SD, total variance 1
  sd_w <- sqrt(1 - icc)          # within-floor SD
  u <- rnorm(n_clusters, sd = sd_b)[floor_id]
  e <- rnorm(length(floor_id), sd = sd_w)
  y <- effect * d_floor + u + e
  list(y = y, d = d_floor, floor = floor_id)
}

naive_p <- numeric(1000)
cluster_p <- numeric(1000)
for (r in seq_len(1000)) {
  s <- sim_cluster()
  naive_p[r] <- t.test(s$y ~ s$d, var.equal = TRUE)$p.value
  fm <- tapply(s$y, s$floor, mean)
  fd <- tapply(s$d, s$floor, mean)
  cluster_p[r] <- t.test(fm ~ fd, var.equal = TRUE)$p.value
}
cat("False-positive rate at nominal 5% (true effect 0):\n")
cat("  naive individual analysis:", round(mean(naive_p < 0.05), 3), "\n")
cat("  floor-level analysis:    ", round(mean(cluster_p < 0.05), 3), "\n")
cat("  theory for naive test:   about 0.160 (design effect 1.95)\n")

# ---------------------------------------------------------------------------
# 8. Assessment block
# ---------------------------------------------------------------------------
# Task A. Recompute the MDE for 150 per arm with SD 8. Compare with the
#         simulated power at the MDE you computed (should be near 0.8).
# Task B. Using the design effect formula, how many floors of size 20 are
#         needed so that a floor-level test has 80% power for effect 4
#         when the ICC is 0.05 and the floor-level SD is sqrt(0.05 + 0.95/20)?
#         Explain your steps; do not just run a formula you do not understand.
# Task C. Change the DGP so that the covariate is a post-treatment variable
#         (a mediator of the treatment). Explain why adjusting for it changes
#         the estimand, and why the variance argument no longer applies.
# Task D. Pre-analysis plan: write three sentences naming the estimand, the
#         primary outcome and the estimator for a repeat of this experiment.
