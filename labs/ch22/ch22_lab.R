# ------------------------------------------------------------------
# Chapter 22 lab: Machine Learning for Prediction
# Independently authored. Aligned to the official course topic machine
# learning for prediction (Week 11 guest lecture). Not the guest lecture.
# STATUS: written, not executed (R not available when prepared).
# Base R only. All data are SYNTHETIC from the data-generating process below.
# ------------------------------------------------------------------

set.seed(2026)

# ---- 1. Data-generating process (synthetic) ----------------------
# y = 1 + 2*x1 - 1*x2 + 0*x3 + 0*x4 + e,   e ~ N(0, 1)
# x1..x4 ~ N(0, 1) independent. True coefficients (excluding intercept):
#   beta1 = 2, beta2 = -1, beta3 = 0, beta4 = 0
n <- 120
p <- 4
X <- matrix(rnorm(n * p), n, p)
colnames(X) <- paste0("x", 1:p)
true_beta <- c(2, -1, 0, 0)
y <- 1 + X %*% true_beta + rnorm(n)

dat <- data.frame(y = as.numeric(y), X)

# ---- 2. Research question and estimand ----------------------------
# Research question: how well does a fitted linear predictor perform on
# NEW observations drawn from the same process?
# Estimand: prediction risk R(f) = E[(Y - f(X))^2] for the best linear
# predictor. Here the conditional mean is linear, so the best predictor is
# 1 + 2*x1 - 1*x2, with risk equal to the noise variance, 1.
# Estimator: least squares fitted on a training set.
# Estimate: the fitted coefficients and the error they produce on held-out data.

# ---- 3. PREDICTION TASK (written before the code) -----------------
# Predict y for 40 new observations. Before running the code below,
# write down: (a) what you expect the training MSE to be relative to the
# test MSE; (b) whether adding noise predictors x3 and x4 to the model
# should reduce or increase test MSE. Then compare with the output.

# ---- 4. Train / test split and the two errors --------------------
test_idx <- sample(seq_len(n), 40)
train <- dat[-test_idx, ]
test  <- dat[test_idx, ]

fit_full <- lm(y ~ x1 + x2 + x3 + x4, data = train)
fit_true <- lm(y ~ x1 + x2, data = train)

mse <- function(obs, pred) mean((obs - pred)^2)

cat("--- Train vs test MSE ---\n")
cat("Full model   train MSE:", round(mse(train$y, predict(fit_full)), 3), "\n")
cat("Full model   test  MSE:", round(mse(test$y,  predict(fit_full, test)), 3), "\n")
cat("Two-predictor train MSE:", round(mse(train$y, predict(fit_true)), 3), "\n")
cat("Two-predictor test  MSE:", round(mse(test$y,  predict(fit_true, test)), 3), "\n")
cat("True noise variance (the floor for test MSE): 1\n\n")

# ---- 5. k-fold cross-validation, by hand -------------------------
# CV estimate = (1/K) * sum over folds of MSE_k, with each fold's model
# fitted on the other K - 1 folds.
kfold_cv <- function(data, formula, K = 5) {
  folds <- sample(rep(seq_len(K), length.out = nrow(data)))
  fold_mse <- numeric(K)
  for (k in seq_len(K)) {
    fit <- lm(formula, data = data[folds != k, ])
    held <- data[folds == k, ]
    fold_mse[k] <- mse(held$y, predict(fit, held))
  }
  mean(fold_mse)
}

cv_full <- kfold_cv(dat, y ~ x1 + x2 + x3 + x4, K = 5)
cv_true <- kfold_cv(dat, y ~ x1 + x2, K = 5)
cat("--- 5-fold CV estimates ---\n")
cat("Full model CV MSE:", round(cv_full, 3), "\n")
cat("Two-predictor CV MSE:", round(cv_true, 3), "\n")
cat("Truth: the two-predictor model is the correct specification.\n\n")

# ---- 6. Ridge regression with a penalty chosen by CV -------------
# Closed form with centred variables: beta = (X'X + lambda I)^{-1} X'y.
# Here we centre X and y so that no intercept penalty is needed.
ridge_fit <- function(Xc, yc, lambda) {
  solve(t(Xc) %*% Xc + lambda * diag(ncol(Xc)), t(Xc) %*% yc)
}

Xc <- scale(as.matrix(dat[, paste0("x", 1:p)]), center = TRUE, scale = FALSE)
yc <- dat$y - mean(dat$y)

ridge_cv <- function(lambda, K = 5) {
  folds <- sample(rep(seq_len(K), length.out = n))
  fold_mse <- numeric(K)
  for (k in seq_len(K)) {
    b <- ridge_fit(Xc[folds != k, , drop = FALSE], yc[folds != k], lambda)
    pred <- Xc[folds == k, , drop = FALSE] %*% b
    fold_mse[k] <- mean((yc[folds == k] - pred)^2)
  }
  mean(fold_mse)
}

lambdas <- c(0, 0.1, 1, 5, 20)
set.seed(11)  # separate seed so the CV folds are reproducible here
cv_grid <- sapply(lambdas, ridge_cv)
best_lambda <- lambdas[which.min(cv_grid)]

cat("--- Ridge: CV error by lambda ---\n")
print(round(data.frame(lambda = lambdas, cv_mse = cv_grid), 3))
cat("Chosen lambda:", best_lambda, "\n")
cat("Ridge coefficients at chosen lambda (truth: 2, -1, 0, 0):\n")
print(round(as.numeric(ridge_fit(Xc, yc, best_lambda)), 3))
cat("\n")

# ---- 7. Diagnostic: is the model failing for some observations? ----
# Look at residuals on the test set, split by the sign of x1. A large gap
# between the two groups would suggest a misspecified or under-served region.
res_test <- test$y - predict(fit_true, test)
grp <- ifelse(test$x1 > 0, "x1 > 0", "x1 <= 0")
cat("--- Diagnostic: test MSE by subgroup ---\n")
print(tapply(res_test^2, grp, mean))
cat("Report the subgroup sizes too:\n")
print(table(grp))
cat("\n")

# ---- 8. Failure demonstration: leakage from feature selection -----
# Outcome and all 40 candidate features are PURE NOISE, so the true
# out-of-sample R^2 is about zero.
# Leaky pipeline: choose the feature most correlated with y on the FULL
#   sample, then cross-validate a one-feature regression.
# Honest pipeline: repeat the choice inside each training fold.
set.seed(404)
n_leak <- 40
p_leak <- 40
Z <- matrix(rnorm(n_leak * p_leak), n_leak, p_leak)
z_y <- rnorm(n_leak)

oof_r2 <- function(pick_inside, K = 5) {
  folds <- sample(rep(seq_len(K), length.out = n_leak))
  pred <- numeric(n_leak)
  j_global <- which.max(abs(cor(Z, z_y)))
  for (k in seq_len(K)) {
    tr <- folds != k
    j <- if (pick_inside) which.max(abs(cor(Z[tr, ], z_y[tr]))) else j_global
    fit <- lm(z_y[tr] ~ Z[tr, j])
    pred[!tr] <- coef(fit)[1] + coef(fit)[2] * Z[!tr, j]
  }
  1 - sum((z_y - pred)^2) / sum((z_y - mean(z_y))^2)
}

set.seed(505)
leaky  <- replicate(200, oof_r2(FALSE))
honest <- replicate(200, oof_r2(TRUE))
cat("--- Leakage demonstration (true R^2 is about 0) ---\n")
cat("Mean out-of-fold R^2, leaky selection:  ", round(mean(leaky), 3), "\n")
cat("Mean out-of-fold R^2, honest selection: ", round(mean(honest), 3), "\n")
cat("A leaky score well above zero with a noise outcome is the warning sign.\n\n")

# ---- 9. ASSESSMENT BLOCK -----------------------------------------
# Task A. In the train/test section, explain why the training MSE is lower
#         than the test MSE for the full model. Is the gap larger for the
#         full model or the two-predictor model? Why?
# Task B. Using the CV section, change K to 10 and rerun. Does the CV
#         estimate change much? Explain in terms of how much training data
#         each fit uses.
# Task C. In the ridge section, which lambda did CV choose, and why does
#         the chosen coefficient on x1 differ from its OLS value? Confirm
#         that the closed form matches lm() when lambda = 0.
# Task D. In the leakage section, explain in one sentence why the leaky
#         score is inflated even though every feature is noise.
# Task E. Write a short paragraph stating whether this predictor could be
#         used to say what would happen if x1 were changed by intervention.
#         Justify your answer using the prediction-is-not-intervention section.
