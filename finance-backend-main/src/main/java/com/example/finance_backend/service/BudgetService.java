package com.example.finance_backend.service;

import com.example.finance_backend.dto.BudgetRequest;
import com.example.finance_backend.dto.BudgetStatusResponse;
import com.example.finance_backend.exception.BadRequestException;
import com.example.finance_backend.exception.ResourceNotFoundException;
import com.example.finance_backend.model.Budget;
import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.TransactionType;
import com.example.finance_backend.model.User;
import com.example.finance_backend.repository.BudgetRepository;
import com.example.finance_backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BudgetService {

    @Autowired
    private BudgetRepository budgetRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    public BudgetStatusResponse create(User user, BudgetRequest request) {
        if (budgetRepository.existsByUserIdAndCategoryAndMonthAndYear(
                user.getId(), request.getCategory(), request.getMonth(), request.getYear())) {
            throw new BadRequestException("A budget for this category and month already exists");
        }

        Budget budget = new Budget();
        budget.setUser(user);
        budget.setCategory(request.getCategory());
        budget.setMonthlyLimit(request.getMonthlyLimit());
        budget.setMonth(request.getMonth());
        budget.setYear(request.getYear());

        Budget saved = budgetRepository.save(budget);
        return toStatus(user, saved);
    }

    public BudgetStatusResponse update(User user, Long id, BudgetRequest request) {
        Budget budget = findOwned(user, id);
        budget.setCategory(request.getCategory());
        budget.setMonthlyLimit(request.getMonthlyLimit());
        budget.setMonth(request.getMonth());
        budget.setYear(request.getYear());

        Budget saved = budgetRepository.save(budget);
        return toStatus(user, saved);
    }

    public void delete(User user, Long id) {
        Budget budget = findOwned(user, id);
        budgetRepository.delete(budget);
    }

    public List<BudgetStatusResponse> getForMonth(User user, int month, int year) {
        return budgetRepository.findByUserIdAndMonthAndYear(user.getId(), month, year)
                .stream().map(b -> toStatus(user, b)).collect(Collectors.toList());
    }

    private BudgetStatusResponse toStatus(User user, Budget budget) {
        YearMonth ym = YearMonth.of(budget.getYear(), budget.getMonth());
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.atEndOfMonth();

        List<Transaction> expenses = transactionRepository.findByUserIdAndCategoryAndTypeAndDateBetween(
                user.getId(), budget.getCategory(), TransactionType.EXPENSE, start, end);

        BigDecimal spent = expenses.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new BudgetStatusResponse(budget.getId(), budget.getCategory(), budget.getMonthlyLimit(),
                spent, budget.getMonth(), budget.getYear());
    }

    private Budget findOwned(User user, Long id) {
        Budget budget = budgetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Budget not found with id: " + id));

        if (!budget.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Budget not found with id: " + id);
        }
        return budget;
    }
}
