package com.example.finance_backend.service;

import com.example.finance_backend.dto.CategorySummary;
import com.example.finance_backend.dto.DashboardSummaryResponse;
import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.TransactionType;
import com.example.finance_backend.model.User;
import com.example.finance_backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private TransactionRepository transactionRepository;

    public DashboardSummaryResponse getSummary(User user, int month, int year) {
        YearMonth ym = YearMonth.of(year, month);
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.atEndOfMonth();

        List<Transaction> transactions = transactionRepository
                .findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);

        BigDecimal totalIncome = sumByType(transactions, TransactionType.INCOME);
        BigDecimal totalExpense = sumByType(transactions, TransactionType.EXPENSE);

        List<CategorySummary> expenseByCategory = groupByCategory(transactions, TransactionType.EXPENSE);
        List<CategorySummary> incomeByCategory = groupByCategory(transactions, TransactionType.INCOME);

        return new DashboardSummaryResponse(month, year, totalIncome, totalExpense, expenseByCategory, incomeByCategory);
    }

    private BigDecimal sumByType(List<Transaction> transactions, TransactionType type) {
        return transactions.stream()
                .filter(t -> t.getType() == type)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private List<CategorySummary> groupByCategory(List<Transaction> transactions, TransactionType type) {
        Map<String, BigDecimal> grouped = new LinkedHashMap<>();
        transactions.stream()
                .filter(t -> t.getType() == type)
                .forEach(t -> grouped.merge(t.getCategory(), t.getAmount(), BigDecimal::add));

        return grouped.entrySet().stream()
                .map(e -> new CategorySummary(e.getKey(), e.getValue()))
                .collect(Collectors.toList());
    }
}
