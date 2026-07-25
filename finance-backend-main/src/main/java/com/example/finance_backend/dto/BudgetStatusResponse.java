package com.example.finance_backend.dto;

import java.math.BigDecimal;

public class BudgetStatusResponse {
    private Long id;
    private String category;
    private BigDecimal monthlyLimit;
    private BigDecimal spent;
    private BigDecimal remaining;
    private double percentUsed;
    private boolean overBudget;
    private int month;
    private int year;

    public BudgetStatusResponse(Long id, String category, BigDecimal monthlyLimit, BigDecimal spent, int month, int year) {
        this.id = id;
        this.category = category;
        this.monthlyLimit = monthlyLimit;
        this.spent = spent;
        this.remaining = monthlyLimit.subtract(spent);
        this.percentUsed = monthlyLimit.compareTo(BigDecimal.ZERO) == 0 ? 0 :
                spent.multiply(BigDecimal.valueOf(100)).divide(monthlyLimit, 2, java.math.RoundingMode.HALF_UP).doubleValue();
        this.overBudget = spent.compareTo(monthlyLimit) > 0;
        this.month = month;
        this.year = year;
    }

    public Long getId() { return id; }
    public String getCategory() { return category; }
    public BigDecimal getMonthlyLimit() { return monthlyLimit; }
    public BigDecimal getSpent() { return spent; }
    public BigDecimal getRemaining() { return remaining; }
    public double getPercentUsed() { return percentUsed; }
    public boolean isOverBudget() { return overBudget; }
    public int getMonth() { return month; }
    public int getYear() { return year; }
}
