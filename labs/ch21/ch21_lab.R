# STATUS: written, not executed (R not available when prepared).
#
# Chapter 21 lab: honest comparisons, intervals for differences, and a truncated-axis failure.
# Base R only. No packages.
#
# Data: SYNTHETIC. Generated below from a known data-generating process (DGP), so every answer
# can be checked against ground truth. Nothing here is a finding about any real program.
#
# Estimated time: 45-60 minutes.

set.seed(2121)  # deterministic: the same data every run

## ---- 1. Research question and estimand ------------------------------------
# Research question: does the synthetic training program raise average test scores, and how
# precisely can we say by how much?
# Estimand: the true difference in population mean score, program minus control. Call it delta.
# Estimator: the difference of the two sample means. Estimate: its value in this sample.
# True delta in the DGP below: 0.3 points. This is known only because we generated the data.

true_delta <- 0.3
n_per_group <- 60
sigma <- 1          # residual standard deviation of an individual score (synthetic)
baseline_mean <- 10 # control group mean in the DGP

## ---- 2. Prediction task (answer before running the code) ----------------
# PREDICTION: Given n = 60 per group and sigma = 1, will the 95% interval for delta include
# the true value 0.3? Roughly, what half-width do you expect?
# Write your answer in a comment before running section 3.
# Hint: half-width is about 1.96 times the standard error of the difference, and that standard error
# is sqrt(2 * sigma^2 / n).

## ---- 3. Simulate the synthetic experiment and compute the estimate -------
control <- rnorm(n_per_group, mean = baseline_mean, sd = sigma)
program <- rnorm(n_per_group, mean = baseline_mean + true_delta, sd = sigma)

mean_c <- mean(control)
mean_p <- mean(program)
delta_hat <- mean_p - mean_c

# Standard error of the difference, using the sample variances of the two groups.
se_diff <- sqrt(var(control) / n_per_group + var(program) / n_per_group)
half_width <- 1.96 * se_diff
ci <- delta_hat + c(-1, 1) * half_width

cat("---- Section 3: estimate and interval ----\n")
cat(sprintf("Control mean:          %.3f\n", mean_c))
cat(sprintf("Program mean:          %.3f\n", mean_p))
cat(sprintf("Estimate of delta:     %.3f   (truth: %.3f)\n", delta_hat, true_delta))
cat(sprintf("Standard error:        %.3f\n", se_diff))
cat(sprintf("95%% interval:          (%.3f, %.3f)\n", ci[1], ci[2]))
cat(sprintf("Interval covers truth: %s\n", ifelse(ci[1] <= true_delta & true_delta <= ci[2], "yes", "no")))
cat(sprintf("Interval excludes 0:   %s\n", ifelse(ci[1] > 0 | ci[2] < 0, "yes", "no")))
cat("\n")

# Compare with the expected standard error from the DGP: sqrt(2 * sigma^2 / n).
se_truth <- sqrt(2 * sigma^2 / n_per_group)
cat(sprintf("Expected SE from the DGP: %.3f  (estimated: %.3f)\n\n", se_truth, se_diff))

## ---- 4. Diagnostic: is the stated coverage honest? -----------------------
# Repeat the experiment many times and count how often the 95% interval covers the true delta.
# Coverage should be close to 0.95. Monte Carlo error with 2000 reps is about 0.005.
n_rep <- 2000
covered <- logical(n_rep)
for (r in seq_len(n_rep)) {
  c_r <- rnorm(n_per_group, mean = baseline_mean, sd = sigma)
  p_r <- rnorm(n_per_group, mean = baseline_mean + true_delta, sd = sigma)
  d_r <- mean(p_r) - mean(c_r)
  se_r <- sqrt(var(c_r) / n_per_group + var(p_r) / n_per_group)
  covered[r] <- (d_r - 1.96 * se_r <= true_delta) & (true_delta <= d_r + 1.96 * se_r)
}
cat("---- Section 4: coverage diagnostic ----\n")
cat(sprintf("Empirical coverage over %d reps: %.3f  (nominal: 0.95)\n\n", n_rep, mean(covered)))

## ---- 5. Failure demonstration: the same estimate on two baselines --------
# Bars encode length, so the baseline matters. Compare a zero baseline with a truncated baseline.
means_show <- c(control = mean_c, program = mean_p)
L <- 9.8  # truncated baseline used for the misleading chart

perceived_truncated <- (means_show["program"] - L) / (means_show["control"] - L)
true_ratio <- means_show["program"] / means_show["control"]

cat("---- Section 5: truncated baseline ----\n")
cat(sprintf("True ratio program/control:         %.4f\n", true_ratio))
cat(sprintf("Perceived ratio with baseline %.1f:  %.2f\n", L, perceived_truncated))
cat("The truncated bars look far more different than the data justify.\n\n")

# Draw both versions so the distortion can be seen. Base graphics only.
op <- par(mfrow = c(1, 2))
barplot(means_show, ylim = c(0, 11), main = "Zero baseline (honest)", ylab = "Mean score", col = c("grey70", "steelblue"))
barplot(means_show, ylim = c(L, 10.8), main = "Truncated baseline (misleading)", ylab = "Mean score", col = c("grey70", "steelblue"))
par(op)

# Failure of the overlap rule: individual intervals versus the interval for the difference.
ci_c <- mean_c + c(-1, 1) * 1.96 * sqrt(var(control) / n_per_group)
ci_p <- mean_p + c(-1, 1) * 1.96 * sqrt(var(program) / n_per_group)
cat("Individual 95% intervals:\n")
cat(sprintf("  control: (%.3f, %.3f)\n", ci_c[1], ci_c[2]))
cat(sprintf("  program: (%.3f, %.3f)\n", ci_p[1], ci_p[2]))
cat(sprintf("Individual intervals overlap: %s\n", ifelse(ci_c[2] >= ci_p[1], "yes", "no")))
cat(sprintf("Interval for the difference excludes 0: %s\n\n", ifelse(ci[1] > 0 | ci[2] < 0, "yes", "no")))

## ---- 6. Assessment block ---------------------------------------------------
# Task A. Recompute the interval for delta using a t quantile instead of 1.96. Use
#         qt(0.975, df = 2 * n_per_group - 2). Report the change in width, and explain why it is small here.
# Task B. Change n_per_group to 10 and rerun section 4. Report the coverage and say what it implies
#         about the normal approximation at small sample sizes.
# Task C. The truncated chart in section 5 uses L = 9.8. Find the value of L at which the perceived
#         ratio equals 1.5. Show your algebra: (program - L) / (control - L) = 1.5, solve for L.
# Task D. Redesign the section 5 chart as a dot plot with the interval for delta, and write a one-line
#         caption that defines the interval. List the three changes you made and the distortion each removes.
#
# Write your answers as comments below this line, then rerun the script.
