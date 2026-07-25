package com.example.finance_backend.dto;

import java.math.BigDecimal;
import java.util.List;

public class DashboardSummaryResponse {
    private int month;
    private int year;
    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal balance;
    private List<CategorySummary> expenseByCategory;
    private List<CategorySummary> incomeByCategory;

    public DashboardSummaryResponse(int month, int year, BigDecimal totalIncome, BigDecimal totalExpense,
                                     List<CategorySummary> expenseByCategory, List<CategorySummary> incomeByCategory) {
        this.month = month;
        this.year = year;
        this.totalIncome = totalIncome;
        this.totalExpense = totalExpense;
        this.balance = totalIncome.subtract(totalExpense);
        this.expenseByCategory = expenseByCategory;
        this.incomeByCategory = incomeByCategory;
    }

    public int getMonth() { return month; }
    public int getYear() { return year; }
    public BigDecimal getTotalIncome() { return totalIncome; }
    public BigDecimal getTotalExpense() { return totalExpense; }
    public BigDecimal getBalance() { return balance; }
    public List<CategorySummary> getExpenseByCategory() { return expenseByCategory; }
    public List<CategorySummary> getIncomeByCategory() { return incomeByCategory; }
}
