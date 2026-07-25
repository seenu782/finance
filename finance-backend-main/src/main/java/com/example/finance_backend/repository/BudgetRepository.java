package com.example.finance_backend.repository;

import com.example.finance_backend.model.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUserIdAndMonthAndYear(Long userId, int month, int year);

    Optional<Budget> findByUserIdAndCategoryAndMonthAndYear(Long userId, String category, int month, int year);

    boolean existsByUserIdAndCategoryAndMonthAndYear(Long userId, String category, int month, int year);
}
