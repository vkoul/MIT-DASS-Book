# Chapter 5 lab: exploratory data analysis with a synthetic income dataset
#
# Status: WRITTEN, NOT YET EXECUTED. R was not installed on the machine where this file was written.
# Run it top to bottom in a clean R session (R >= 4.1, base packages only) before relying on it.
#
# Data: SYNTHETIC. Generated below from a known data-generating process, so every
# answer can be checked against ground truth. It is not real household data and must
# not be reported as a finding about any population.
#
# Estimated time: 60-90 minutes.

set.seed(2023)  # deterministic: the same data every run

## ---- 1. Question, unit, population, and data dictionary -------------------
# Research question (descriptive): how is household monthly income distributed, and does the
# shape differ between urban and rural households?
# Observational unit: one household. Target population: households in a hypothetical country.
# Units: currency units per month. Missingness: about 5% of incomes are recorded as NA.

n <- 2000
region <- factor(sample(c("urban", "rural"), n, replace = TRUE, prob = c(0.6, 0.4)))
# True DGP: log-income is normal; urban households have a higher mean and a wider spread.
log_income <- ifelse(region == "urban",
                     rnorm(n, mean = log(900), sd = 0.55),
                     rnorm(n, mean = log(600), sd = 0.40))
income <- exp(log_income)
income[sample(n, 100)] <- NA   # 5% missing, at random by construction
household <- data.frame(id = seq_len(n), region = region, income = income)

dictionary <- data.frame(
  variable = c("id", "region", "income"),
  meaning  = c("household id", "urban or rural", "monthly income (synthetic currency units)"),
  type     = c("integer", "factor", "numeric, NA allowed")
)
print(dictionary)

## ---- 2. Check the data before plotting -------------------------------------
str(household)
cat("missing income:", sum(is.na(household$income)), "of", nrow(household), "\n")
cat("duplicate ids:", sum(duplicated(household$id)), "\n")
cat("negative or zero incomes:", sum(household$income <= 0, na.rm = TRUE), "\n")
summary(household$income)
# Task A: write down a prediction before you plot. Should the distribution be symmetric or skewed?
# Would urban and rural differ in center, spread, or both?

## ---- 3. Histograms by hand (toy data, equal and unequal bins) ---------------
toy <- c(143, 147, 152, 158, 161, 166, 171, 178, 183)   # the chapter's nine heights
# NOTE: R's hist() uses right-closed bins (a, b] by default. The chapter text writes bins as
# [a, b). The counts are identical here because no observation falls exactly on an edge.
breaks10 <- seq(140, 190, by = 10)
counts <- hist(toy, breaks = breaks10, plot = FALSE)$counts
print(counts)                                # 2 2 2 2 1
density_heights <- counts / (length(toy) * diff(breaks10))
print(density_heights)                       # 2/90 four times, then 1/90
print(sum(density_heights * diff(breaks10))) # total area = 1

# Unequal bins: [0, 1) with 5 observations and [1, 3) with 5 observations.
unequal <- c(0.2, 0.4, 0.5, 0.7, 0.9, 1.2, 1.5, 2.0, 2.5, 2.8)
h <- hist(unequal, breaks = c(0, 1, 3), plot = FALSE)
print(h$counts / (length(unequal) * diff(c(0, 1, 3))))   # 0.5 and 0.25
# Task B: verify by hand that each bar's area equals its relative frequency.

## ---- 4. Density histogram and KDE with bandwidth choices --------------------
x <- na.omit(household$income)
hist(x, breaks = 40, freq = FALSE, main = "Income (density histogram)", xlab = "monthly income")
lines(density(x), lwd = 2)
# Compare the default bandwidth with a small and a large one.
plot(density(x, bw = "nrd0"), main = "KDE bandwidth choices", xlab = "monthly income")
lines(density(x, bw = 0.05 * sd(x)), lty = 2)    # too rough
lines(density(x, bw = 0.8 * sd(x)), lty = 3)     # too smooth
legend("topright", c("default", "small", "large"), lty = 1:3)
# Income is positive and skewed; try log(income) as well and discuss what changes.
hist(log(x), breaks = 40, freq = FALSE, main = "log income", xlab = "log monthly income")
# Task C: which bandwidth hides real features? Which shows noise? Name one boundary effect.

## ---- 5. Empirical CDFs and group comparisons --------------------------------
urban <- household$income[household$region == "urban"]
rural <- household$income[household$region == "rural"]
urban <- na.omit(urban)
rural <- na.omit(rural)
plot(ecdf(urban), main = "ECDF by region", xlab = "monthly income", verticals = TRUE, do.points = FALSE)
lines(ecdf(rural), col = "grey40", verticals = TRUE, do.points = FALSE)
legend("bottomright", c("urban", "rural"), lty = 1, col = c("black", "grey40"))
# A crossing of two CDFs means neither group stochastically dominates the other.
# Task D: at which incomes do the CDFs cross, if at all? What does a crossing mean?
# Weights: the synthetic sample is self-weighted. With real survey data, use the design weights
# and do not call naive weighted estimates design-correct inference.

## ---- 6. Bivariate view and a plausible confounder --------------------------
# Synthetic age (in years) is related to income in this DGP only through region.
household$age <- round(runif(n, 18, 80))
aggregate(income ~ region, data = household, FUN = median)
boxplot(log(income) ~ region, data = household, main = "log income by region")
# Task E: is the age-income pattern the same within each region? Explain why a pooled
# association can mislead.

## ---- 7. Research memo (fill in) -------------------------------------------
# Finding 1 (supported):  ...
# Finding 2 (supported):  ...
# Finding 3 (supported):  ...
# Limitation 1:           synthetic data; ...
# Limitation 2:           ...
# Follow-up question:     ...
# Do not claim causation: this lab has no design that identifies an effect of region on income.

## ---- 8. Assessment ---------------------------------------------------------
# (a) Hand-compute the density height and area for the bin [0, 1) with count 5 among 10 observations.
# (b) Predict how the bandwidth changes the KDE when you double it. Then check.
# (c) Debug a misleading plot: a histogram of raw counts with unequal bins. Fix it.
# (d) Analyse a fresh dataset (provide your own) and justify each choice.

# Session information for the reproducibility appendix:
sessionInfo()
