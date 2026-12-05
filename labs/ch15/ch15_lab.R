# Chapter 15 lab: nonparametric regression on a synthetic dataset
#
# STATUS: written, not executed (R not available when prepared).
#
# Data: SYNTHETIC. Generated below from a known regression function, so every
# estimate can be compared with the truth. Nothing here is a finding about a real population.
#
# Base R only. No packages. Run top to bottom in a clean session.

set.seed(1515)  # deterministic: the same data every run

## ---- 1. Research question, estimand, and data-generating process -----------
# Research question: how does the average outcome Y change with x, without
# assuming a linear or other fixed form?
#
# Estimand: m(x) = E[Y | X = x]. For this synthetic process the truth is known:
#   m(x) = sin(2 * pi * x),   X ~ Uniform(0, 1),   Y = m(X) + eps,   eps ~ Normal(0, 0.3^2)
# True values we will compare against:
#   m(0.25) = 1,  m(0.50) = 0,  m(0.75) = -1,  m(0) = 0

n     <- 500
sigma <- 0.3
x     <- runif(n, 0, 1)
y     <- sin(2 * pi * x) + rnorm(n, 0, sigma)

truth <- function(x0) sin(2 * pi * x0)

## ---- 2. Prediction task (write your answer before running the next lines) --
# Prediction: a straight-line fit y ~ x will have a fitted value near 0 at x = 0.5
# and near 0 at x = 0.25, because the true curve is symmetric about the middle.
# Which of these two points do you expect the straight line to get most wrong,
# and what should the sign of the error be at each point? Write it down.

fit_line <- lm(y ~ x)
cat("Straight-line fitted value at 0.25:", round(predict(fit_line, data.frame(x = 0.25)), 3),
    " truth:", round(truth(0.25), 3), "\n")
cat("Straight-line fitted value at 0.50:", round(predict(fit_line, data.frame(x = 0.50)), 3),
    " truth:", round(truth(0.50), 3), "\n\n")

## ---- 3. Binning estimator --------------------------------------------------
bin_edges <- seq(0, 1, by = 0.1)
bin_id    <- cut(x, breaks = bin_edges, include.lowest = TRUE, labels = FALSE)
bin_means <- tapply(y, bin_id, mean)
bin_mid   <- (bin_edges[-1] + bin_edges[-length(bin_edges)]) / 2

binning_at <- function(x0) {
  b <- cut(x0, breaks = bin_edges, include.lowest = TRUE, labels = FALSE)
  bin_means[as.character(b)]
}

cat("Binning estimates (bin width 0.1) at x = 0.25, 0.50:\n")
cat("  0.25:", round(binning_at(0.25), 3), " truth:", round(truth(0.25), 3), "\n")
cat("  0.50:", round(binning_at(0.50), 3), " truth:", round(truth(0.50), 3), "\n\n")

## ---- 4. Kernel and local linear estimators --------------------------------
# Epanechnikov kernel: K(u) = 0.75 * (1 - u^2) for |u| <= 1, else 0.
epan <- function(u) ifelse(abs(u) <= 1, 0.75 * (1 - u^2), 0)

# Nadaraya-Watson: kernel-weighted average.
nw <- function(x0, x, y, h) {
  w <- epan((x - x0) / h)
  if (sum(w) == 0) return(NA_real_)   # no data inside the window
  sum(w * y) / sum(w)
}

# Local linear: weighted least squares line centred at x0; the intercept is the fit.
ll <- function(x0, x, y, h) {
  w <- epan((x - x0) / h)
  keep <- w > 0
  if (sum(keep) < 2) return(NA_real_)
  fit <- lm(y[keep] ~ I(x[keep] - x0), weights = w[keep])
  unname(coef(fit)[1])
}

cat("Kernel estimates with h = 0.1 at x = 0.25, 0.50:\n")
cat("  NW 0.25:", round(nw(0.25, x, y, 0.1), 3), " LL 0.25:", round(ll(0.25, x, y, 0.1), 3),
    " truth:", round(truth(0.25), 3), "\n")
cat("  NW 0.50:", round(nw(0.50, x, y, 0.1), 3), " LL 0.50:", round(ll(0.50, x, y, 0.1), 3),
    " truth:", round(truth(0.50), 3), "\n\n")

## ---- 5. Bandwidth choice by leave-one-out cross-validation ----------------
loo_error <- function(h, x, y, estimator) {
  n <- length(y)
  err <- numeric(n)
  for (i in seq_len(n)) {
    xi <- x[-i]; yi <- y[-i]
    pred <- estimator(x[i], xi, yi, h)
    err[i] <- if (is.na(pred)) NA else (y[i] - pred)^2
  }
  mean(err, na.rm = TRUE)
}

grid <- c(0.03, 0.05, 0.08, 0.12, 0.2, 0.3)
cv_nw <- sapply(grid, loo_error, x = x, y = y, estimator = nw)
cat("LOO-CV error (Nadaraya-Watson) by bandwidth:\n")
print(data.frame(h = grid, cv_error = round(cv_nw, 4)))
h_cv <- grid[which.min(cv_nw)]
cat("Selected bandwidth:", h_cv, "\n\n")

## ---- 6. Diagnostic: how many observations sit in each window --------------
count_in_window <- function(x0, h) sum(abs(x - x0) <= h)
cat("Observations within h = ", h_cv, " of each target point:\n", sep = "")
for (x0 in c(0, 0.25, 0.5, 0.75, 1)) {
  cat("  x0 =", x0, " count =", count_in_window(x0, h_cv), "\n")
}
cat("Residual check: residuals should show no pattern against x if the bandwidth is adequate.\n")
fitted_nw <- sapply(x, nw, x = x, y = y, h = h_cv)
res_nw    <- y - fitted_nw
cat("Correlation of NW residuals with x (near 0 suggests no leftover trend):",
    round(cor(x, res_nw, use = "complete.obs"), 3), "\n\n")

## ---- 7. Failure demonstration: boundary bias ------------------------------
# Near x = 0 the true curve is sloped. The kernel average is pulled toward the
# interior; the local linear fit should be closer to the truth.
x0_edge <- 0.02
cat("Boundary check at x0 =", x0_edge, " with h =", h_cv, "\n")
cat("  NW estimate:", round(nw(x0_edge, x, y, h_cv), 3),
    " LL estimate:", round(ll(x0_edge, x, y, h_cv), 3),
    " truth:", round(truth(x0_edge), 3), "\n")

# Extrapolation failure: beyond the data there is nothing to average.
cat("Extrapolation to x = 1.2 (outside the design support): NW returns",
    nw(1.2, x, y, h_cv), "\n\n")

## ---- 8. Assessment block ---------------------------------------------------
# Task A. Recompute the binning estimate at x = 0.33 with the bin width 0.1
#         and compare it with the truth. Explain why bin-based errors appear.
# Task B. Vary h over c(0.02, 0.5). Describe how the curve changes and which
#         end of the grid shows high variance and which shows high bias.
# Task C. Verify with a fresh seed that the cross-validated bandwidth is stable.
#         Run set.seed(2) and repeat sections 4 to 5. Does h_cv change?
# Task D. Replace the sine function with a straight line m(x) = 2 * x.
#         Predict first: which estimator should be most efficient, and why?
# Task E. Explain in two sentences why the local linear estimate at x = 0.02 is
#         closer to the truth than the Nadaraya-Watson estimate.
