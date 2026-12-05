# Chapter 12 lab: Estimation: estimands, estimators, and their properties
# STATUS: written, not executed (R not available when prepared).
# Independently authored. Aligned to the official course topic (lecture 12).
# The lecture slides are not reproduced here.
#
# Base R only. Every dataset below is SYNTHETIC and comes from a stated
# data-generating process (DGP), so we know the truth and can compare with it.
#
# Research question: what is the average waiting time for a bus in a city?
# DGP: N = 10000 residents, waiting time W_i ~ Exponential with mean 10 minutes.
# Estimand: the finite-population mean mu = mean(pop). We can compute it here
#           only because we built the population; in real life it is unknown.
# Estimators compared: the sample mean, and the sample median.

set.seed(12012)

# ---------------------------------------------------------------------------
# 1. Build the synthetic population and state the truth
# ---------------------------------------------------------------------------
N <- 10000
pop <- rexp(N, rate = 1 / 10)   # synthetic waiting times, true mean about 10
mu <- mean(pop)                 # estimand (known here because we built pop)
med_pop <- median(pop)          # the quantity the sample median actually targets
cat("Estimand mu (finite-population mean):", round(mu, 3), "\n")
cat("Population median (target of the median):", round(med_pop, 3), "\n")
cat("Theoretical exponential mean 10 and median 10*log(2) =", round(10 * log(2), 3), "\n\n")

# ---------------------------------------------------------------------------
# PREDICTION (write your answer before running section 2):
# (a) Is the sample mean of n = 30 unbiased for mu?
# (b) Is the sample median of n = 30 unbiased for mu? Why or why not,
#     given that the exponential is skewed?
# (c) Which estimator has the smaller MSE, and roughly by how much?
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# 2. Computation: repeated sampling from the known population
# ---------------------------------------------------------------------------
n <- 30
R <- 5000
mean_est <- numeric(R)
med_est <- numeric(R)
for (r in 1:R) {
  s <- sample(pop, n)           # simple random sample without replacement
  mean_est[r] <- mean(s)
  med_est[r] <- median(s)
}

# Summary: bias, variance and MSE. Variance is computed with denominator R
# so that MSE = variance + bias^2 holds exactly for the simulated values.
summarise_est <- function(est, truth, label) {
  m <- mean(est)
  bias <- m - truth
  v <- mean((est - m)^2)
  mse <- mean((est - truth)^2)
  cat(sprintf("%-8s avg=%.3f  bias=%+.3f  var=%.3f  MSE=%.3f  (var+bias^2=%.3f)\n",
              label, m, bias, v, mse, v + bias^2))
  invisible(c(bias = bias, var = v, mse = mse))
}

cat("Truth mu =", round(mu, 3), "\n")
res_mean <- summarise_est(mean_est, mu, "mean")
res_med <- summarise_est(med_est, mu, "median")
cat("Monte Carlo standard error of the average of the sample means:",
    round(sd(mean_est) / sqrt(R), 4), "\n\n")

# ---------------------------------------------------------------------------
# 3. Diagnostic: does the sample mean become consistent as n grows?
# ---------------------------------------------------------------------------
sizes <- c(10, 100, 1000)
for (nn in sizes) {
  est <- replicate(1000, mean(sample(pop, nn)))
  cat(sprintf("n = %5d   MSE of sample mean = %.4f   (theory sigma^2/n = %.4f)\n",
              nn, mean((est - mu)^2), var(pop) / nn))
}
cat("\n")

# ---------------------------------------------------------------------------
# 4. Method of moments versus maximum likelihood for uniform[0, theta]
#    True theta = 1, n = 4. Theory: E[MoM] = 1, E[MLE = max] = 4/5 = 0.8,
#    and (n+1)/n * max is unbiased with expectation 1.
# ---------------------------------------------------------------------------
theta <- 1
nu <- 4
Ru <- 20000
U <- matrix(runif(Ru * nu, 0, theta), nrow = Ru)
mom <- 2 * rowMeans(U)
mle <- apply(U, 1, max)
mle_adj <- (nu + 1) / nu * mle

cat(sprintf("Method of moments:  average = %.3f   truth theta = %.1f\n", mean(mom), theta))
cat(sprintf("MLE (sample max):   average = %.3f   theory 4/5 = 0.800\n", mean(mle)))
cat(sprintf("Adjusted MLE:       average = %.3f   truth theta = %.1f\n\n", mean(mle_adj), theta))

# ---------------------------------------------------------------------------
# 5. Bernoulli MLE check: k successes in n trials, MLE = k/n
# ---------------------------------------------------------------------------
p_true <- 0.3
nb <- 50
Rb <- 2000
k <- rbinom(Rb, nb, p_true)
p_mle <- k / nb
cat(sprintf("Bernoulli MLE average over %d samples = %.3f   truth p = %.2f\n", Rb, mean(p_mle), p_true))
cat("Worked example from the chapter: k = 7, n = 10 gives MLE", 7 / 10, "\n\n")

# ---------------------------------------------------------------------------
# 6. Failure demonstration: Horvitz-Thompson with a tiny selection probability
#    Units: values y = (10, 20, 30). One draw with probabilities p.
#    The estimator is y_i / p_i for the drawn unit. Truth: total = 60.
# ---------------------------------------------------------------------------
y <- c(10, 20, 30)
p <- c(0.495, 0.495, 0.01)
cat("Exact expectation (sum of p * y/p) =", sum(p * (y / p)), " truth = 60\n")

Rh <- 20000
draw <- sample(1:3, Rh, replace = TRUE, prob = p)
est_ht <- y[draw] / p[draw]
cat(sprintf("Simulated average of estimates = %.2f   (truth 60)\n", mean(est_ht)))
cat(sprintf("Median of estimates            = %.2f   (typical estimate is far from 60)\n", median(est_ht)))
cat(sprintf("Share of estimates above 1000  = %.4f   (theory 0.01)\n", mean(est_ht > 1000)))
cat(sprintf("Standard deviation of estimates = %.1f\n\n", sd(est_ht)))

# ---------------------------------------------------------------------------
# 7. Assessment block
#
# T1. Write the estimand, the estimator and the estimate for a survey of
#     commuting time, and say which of the three is random before the survey.
# T2. From section 2, report the bias, variance and MSE of the sample mean and
#     the median. Check that MSE = variance + bias^2 holds in your output.
# T3. Explain why the median's bias in section 2 is not a sampling accident:
#     what does the median estimate for a skewed population?
# T4. Using section 3, describe in one sentence how the MSE changes with n and
#     which part of MSE = variance + bias^2 shrinks.
# T5. In section 4, explain why the sample maximum is biased downward, and
#     verify that the adjusted estimator's average is close to 1.
# T6. In section 6, explain why the estimator with a small selection
#     probability is unbiased yet its typical estimate is far below 60. What
#     would you change in the design to reduce the variance?
# T7. Change n in section 2 to 300 and state whether the bias of the median
#     changes. Justify your answer with the population median and mean.
# ---------------------------------------------------------------------------
