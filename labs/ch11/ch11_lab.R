# STATUS: written, not executed (R not available when prepared).
# Chapter 11 lab: Sampling Distributions and the Central Limit Theorem
# Base R only. All data are SYNTHETIC.
#
# Data-generating process (DGP):
#   Population: commute times y ~ Exponential with rate 1/10, so the TRUE
#   mean mu = 10 minutes and the TRUE standard deviation sigma = 10 minutes.
#   Clustered population: 20 neighborhoods x 20 residents, with a random
#   neighborhood effect a_j ~ N(0, rho * sigma^2) and residual noise
#   e_ij ~ N(0, (1 - rho) * sigma^2), total variance sigma^2 = 1 (units scaled).
#
# Research question: how does the sample mean of commute times vary across
# surveys, and how wide must a 95% interval be? Estimand: mu. Estimator: the
# sample mean ybar. Estimate: the number from one realized survey.
#
# Prediction (write your answer before running the code):
#   Going from n = 25 to n = 100, the SD of ybar will fall by a factor of
#   ______ (1/2, 1/4, or 1/sqrt(2)?). Also: the 95% z-interval coverage at n = 5
#   will be ______ (above, below, or equal to 95%)?

set.seed(20260611)

mu_true    <- 10
sigma_true <- 10     # for an exponential with mean 10, the SD is also 10

# ---- Task 1: sampling distribution of the mean for several n ------------
sample_means <- function(n, reps = 10000, rate = 1 / mu_true) {
  replicate(reps, mean(rexp(n, rate = rate)))
}

ns <- c(5, 25, 100)
means_by_n <- lapply(ns, sample_means)
names(means_by_n) <- paste0("n", ns)

par(mfrow = c(1, 3))
for (k in seq_along(ns)) {
  hist(means_by_n[[k]], breaks = 60, main = paste("ybar, n =", ns[k]),
       xlab = "sample mean (minutes)", col = "grey85")
  abline(v = mu_true, col = "red", lwd = 2)
}
par(mfrow = c(1, 1))

# ---- Task 2: standard error check ---------------------------------------
# Truth: SE(ybar) = sigma / sqrt(n).  Compare to the empirical SD.
se_check <- data.frame(
  n         = ns,
  empirical = sapply(means_by_n, sd),
  theory    = sigma_true / sqrt(ns)
)
cat("\nTask 2: empirical SD vs sigma/sqrt(n)\n")
print(se_check, digits = 4)
# Expected: the two columns agree within Monte Carlo error (about 1-2%).

# ---- Task 3: coverage of nominal 95% z-intervals ------------------------
# A z-interval uses the estimated standard error s/sqrt(n).
coverage_z <- function(n, reps = 10000, rate = 1 / mu_true) {
  hits <- replicate(reps, {
    y    <- rexp(n, rate = rate)
    half <- 1.96 * sd(y) / sqrt(n)
    abs(mean(y) - mu_true) <= half
  })
  mean(hits)
}

cov_table <- data.frame(
  n        = c(5, 25, 100, 400),
  coverage = sapply(c(5, 25, 100, 400), coverage_z)
)
cat("\nTask 3: coverage of nominal 95% z-intervals (truth = 0.95)\n")
print(cov_table, digits = 4)
# Compare: at n = 5 coverage is below 0.95; it approaches 0.95 as n grows.
# Also compute the t-interval coverage at n = 5 and report whether it is closer.
cov_t5 <- mean(replicate(10000, {
  y    <- rexp(5, rate = 1 / mu_true)
  half <- qt(0.975, df = 4) * sd(y) / sqrt(5)
  abs(mean(y) - mu_true) <= half
}))
cat("t-interval coverage at n = 5 (truth = 0.95):", round(cov_t5, 4), "\n")

# ---- Task 4: clustered data and the design effect -----------------------
# Truth: deff = 1 + (m - 1) * rho, with m = 20, rho = 0.05, deff = 1.95.
# Var(ybar) = sigma^2 * deff / n. Here sigma^2 = 1 (units scaled), n = 400.
m_size <- 20
n_clus <- 20
rho    <- 0.05

draw_clustered_mean <- function() {
  a <- rnorm(n_clus, 0, sqrt(rho))                 # neighborhood effects
  e <- rnorm(n_clus * m_size, 0, sqrt(1 - rho))    # individual noise
  y <- rep(a, each = m_size) + e
  c(mean = mean(y), naive_se = sd(y) / sqrt(length(y)))
}

clus <- t(replicate(10000, draw_clustered_mean()))
deff_true   <- 1 + (m_size - 1) * rho
var_true    <- 1 * deff_true / (n_clus * m_size)
var_empir   <- var(clus[, "mean"])
cat("\nTask 4: design effect\n")
cat("True deff:", deff_true, "\n")
cat("Empirical var(ybar) / (sigma^2/n):", round(var_empir / (1 / (n_clus * m_size)), 3),
    "(truth:", deff_true, ")\n")
cat("Mean naive SE across reps:", round(mean(clus[, "naive_se"]), 4),
    " vs true SE:", round(sqrt(var_true), 4), "\n")
# Task: effective sample size n / deff. Compute it and explain why it is about 205.

# ---- Task 5: diagnostic and failure demonstration -----------------------
# Cauchy draws have no finite mean or variance. Running means should not settle.
set.seed(20260611)
cauchy_draws <- rcauchy(5000, location = 0, scale = 1)
running_mean <- cumsum(cauchy_draws) / seq_along(cauchy_draws)
cat("\nTask 5: Cauchy running mean at selected n (truth undefined; location = 0)\n")
print(round(running_mean[c(10, 100, 1000, 5000)], 3))
# Diagnostic: plot the running mean. Does it converge, or keep jumping?
plot(running_mean, type = "l", xlab = "n", ylab = "running mean",
     main = "Cauchy: running mean does not settle")
abline(h = 0, lty = 2)

# ---- Assessment block ----------------------------------------------------
# A1. Using the SE formula, what is SE(ybar) at n = 400 when sigma = 10? Compare
#     with the empirical SD from Task 2 logic (use sample_means(400)).
# A2. Recompute the 95% t-interval for this survey: ybar = 52, s = 10, n = 25.
#     Show each arithmetic step and compare with qt(0.975, 24).
# A3. In Task 4, how much too narrow is the naive SE, as a percentage of the
#     correct SE? Explain why this makes coverage fall below 95%.
# A4. Explain why the Cauchy running mean in Task 5 does not satisfy the CLT.
# A5. Change rho to 0 and rerun Task 4. What should deff be, and does the
#     naive SE now match the truth?
