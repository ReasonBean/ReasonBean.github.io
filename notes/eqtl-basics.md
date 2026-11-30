---
layout: note
title: "eQTL mapping basics: from linear models to conditional analysis"
date: 2026-11-29
tags: [notes, R]
description: Linear model for cis-eQTL, covariates, multiple testing, and stepwise conditional analysis.
---

> This is an example note. Replace it with your own content.
> Math: use `$$...$$` both inline and on its own line.
> Every `.md` file in `notes/` with the header above becomes a web page automatically.

## 1. The basic model

For a gene $$g$$ and a variant $$j$$, a cis-eQTL test fits

$$
y_g = \beta_0 + \beta_j x_j + \sum_k \gamma_k c_k + \varepsilon, \qquad \varepsilon \sim N(0, \sigma^2)
$$

where $$y_g$$ is normalized expression, $$x_j$$ (0, 1, or 2) is the allele dosage,
and $$c_k$$ are covariates (genotype PCs, expression PCs or PEER factors, sex, age).

## 2. Example in R

```r
# Simulate genotype and expression for one gene
set.seed(1)
n <- 500
geno <- rbinom(n, 2, 0.3)
expr <- 0.4 * geno + rnorm(n)

# Fit the eQTL model
fit <- lm(expr ~ geno)
summary(fit)$coefficients
```

## 3. Conditional analysis

1. Find the lead variant for the gene.
2. Add it as a covariate and re-test all other cis variants.
3. Repeat until no variant passes the significance threshold.

| Step | Covariates added | Result |
|------|------------------|--------|
| 1 | none | primary signal |
| 2 | primary lead | secondary signal |
| 3 | primary + secondary leads | stop |
