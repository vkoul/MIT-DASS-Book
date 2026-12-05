# Chapter 14 lab: causality and randomized experiments with a synthetic trial
#
# STATUS: written, not executed (R not available when prepared).
#
# Data: SYNTHETIC. Generated below from a stated data-generating process (DGP) with a known
# true ATE, so every estimate can be checked against the truth. Nothing here is a real finding.
# Base R only (no packages). Run top to bottom in a clean session.
#
# Estimated time: 60-90 minutes.

set.seed(2026)  # deterministic: the same data every run

## ---- 1. Research question, estimand, and data-generating process -----------
# Research question: does an offer of a reminder (Z) change on-time payment (Y)?
# Estimands:
#   ATE   = mean over units of [Y_i(1) - Y_i(0)]   (effect of receiving the reminder)
#   ITT   = E[Y | Z = 1] - E[Y | Z = 0]            (effect of being offered the reminder)
#   Wald  = ITT / (P(D = 1 | Z = 1) - P(D = 1 | Z = 0))  (complier effect, under exclusion
#           and monotonicity; these hold by construction here)
#
# True DGP (known to us, not to the estimator):
#   motivation M_i ~ N(0, 1)                      (confounder: affects both outcome and take-up)
#   Z_i ~ Bernoulli(0.5)                          (randomized offer)
#   type: always-taker (prob 0.10), complier (prob 0.70), never-taker (prob 0.20)
#   D_i = 1 if Z_i = 1 and type is complier or always-taker; D_i = 1 if type is always-taker
#   Y_i(0) = 10 + 2 * M_i + e_i,  e_i ~ N(0, 1)
#   Y_i(1) = Y_i(0) + 3                           (constant true effect, so ATE = 3)
# True values: ATE = 3; P(complier) = 0.70; ITT = 0.70 * 3 = 2.1; Wald = 3.

n <- 2000
M <- rnorm(n)
type_u <- runif(n)
type <- ifelse(type_u < 0.10, "always",
        ifelse(type_u < 0.80, "complier", "never"))
Z <- rbinom(n, 1, 0.5)
D <- as.integer((Z == 1 & type %in% c("complier", "always")) | type == "always")
e <- rnorm(n)
Y0 <- 10 + 2 * M + e
# Y_i(1) = Y_i(0) + 3 for everyone; the observed outcome is Y = Y0 + 3 * D (the effect works
# only through receiving treatment, which is the exclusion restriction).
Y  <- Y0 + 3 * D

trial <- data.frame(id = seq_len(n), Z = Z, D = D, M = M, Y = Y, type = type)

cat("True ATE = 3; true ITT = 2.1; true Wald = 3\n")
cat("Synthetic data: n =", n, "\n\n")

## ---- 2. Prediction task (write your answer before running the code) -------
# PREDICTION: before running section 3, write down:
#   (a) the difference in mean Y between Z = 1 and Z = 0 (the ITT). Is it near 2.1 or near 3?
#   (b) the difference in mean Y between D = 1 and D = 0 (the naive treatment comparison).
#       Will it be above or below the truth of 3? Why?
#   (c) the mean of M in the Z = 1 and Z = 0 groups. Are they close?

## ---- 3. Computation: ITT, Wald, and the naive comparison --------------------
itt <- mean(trial$Y[trial$Z == 1]) - mean(trial$Y[trial$Z == 0])
first_stage <- mean(trial$D[trial$Z == 1]) - mean(trial$D[trial$Z == 0])
wald <- itt / first_stage
naive <- mean(trial$Y[trial$D == 1]) - mean(trial$Y[trial$D == 0])

cat(sprintf("ITT (offer effect)      estimate = %.3f   truth = 2.100\n", itt))
cat(sprintf("First stage             estimate = %.3f   truth = 0.700\n", first_stage))
cat(sprintf("Wald (complier effect)  estimate = %.3f   truth = 3.000\n", wald))
cat(sprintf("Naive D comparison      estimate = %.3f   truth = 3.000 (biased by M)\n\n", naive))

## ---- 4. Diagnostic: balance of a pre-treatment covariate --------------------
# Randomization balances M in expectation. Compare standardized differences by arm.
mean_M_z1 <- mean(trial$M[trial$Z == 1])
mean_M_z0 <- mean(trial$M[trial$Z == 0])
std_diff_M <- (mean_M_z1 - mean_M_z0) / sd(trial$M)
cat(sprintf("Balance: mean M | Z=1 = %.3f, mean M | Z=0 = %.3f, standardized difference = %.3f\n",
            mean_M_z1, mean_M_z0, std_diff_M))
cat("A standardized difference well inside +/- 0.1 is ordinary chance imbalance.\n")
cat("Its size is not a reason to discard the trial.\n\n")

# Compare the naive D comparison's balance on M (it should be clearly imbalanced).
mean_M_D1 <- mean(trial$M[trial$D == 1])
mean_M_D0 <- mean(trial$M[trial$D == 0])
cat(sprintf("Balance by take-up: mean M | D=1 = %.3f, mean M | D=0 = %.3f\n\n", mean_M_D1, mean_M_D0))

## ---- 5. Randomization inference for the ITT under the sharp null -----------
# Sharp null: the offer has no effect on any unit. Then Y does not change when Z is permuted.
# Recompute the difference in means for many permutations of Z; the p-value is the share
# at least as extreme as the observed one. Monte Carlo draws, so the p-value has error.
B <- 2000
perm_itt <- numeric(B)
for (b in seq_len(B)) {
  Zb <- sample(trial$Z)
  perm_itt[b] <- mean(trial$Y[Zb == 1]) - mean(trial$Y[Zb == 0])
}
p_two_sided <- mean(abs(perm_itt) >= abs(itt))
cat(sprintf("Randomization-inference two-sided p-value for the ITT (B = %d) = %.4f\n", B, p_two_sided))
cat("Expect a very small value here, because the true ITT is 2.1 and the sharp null is false.\n\n")

## ---- 6. Failure demonstration: differential attrition ---------------------
# Suppose the outcome is lost for control units with high motivation (they are harder to reach).
# Attrition is then related to the outcome, and the randomized comparison among measured units
# no longer targets the ITT.
keep <- !(trial$Z == 0 & trial$M > 0.5)
itt_attrit <- mean(trial$Y[keep & trial$Z == 1]) - mean(trial$Y[keep & trial$Z == 0])
cat(sprintf("ITT with differential attrition = %.3f (truth 2.100)\n", itt_attrit))
cat("Diagnosis: compare the share measured by arm, and compare baseline M among those measured.\n")
cat(sprintf("Measured share: Z=1 %.3f, Z=0 %.3f\n",
            sum(keep & trial$Z == 1) / sum(trial$Z == 1),
            sum(keep & trial$Z == 0) / sum(trial$Z == 0)))
cat(sprintf("Mean M among measured controls = %.3f, among all controls = %.3f\n\n",
            mean(trial$M[keep & trial$Z == 0]), mean(trial$M[trial$Z == 0])))

## ---- 7. Assessment block ----------------------------------------------------
# Task 1. Report the ITT and the Wald estimate in one sentence each. Explain why the Wald
#         estimate is larger than the ITT in this DGP.
# Task 2. Explain, in words, why the naive D comparison is above 3. Which variable is responsible?
# Task 3. Change the take-up of compliers from 0.70 to 0.40 (edit the probabilities in section 1).
#         Predict the new ITT and Wald before rerunning. Does the Wald remain near 3?
# Task 4. Set the true effect to vary across units (add an individual term to Y1) and explain what
#         the ITT and the Wald now estimate. Is the ATE still identified by the difference in means?
# Task 5. Under attrition, report the measured shares and explain which assumption was violated.
#         Name one way to bound the effect when attrition is differential.
# Task 6. Compute the two-sided randomization p-value again with B = 200 and B = 20000. Comment on
#         the Monte Carlo error that changes with B.
