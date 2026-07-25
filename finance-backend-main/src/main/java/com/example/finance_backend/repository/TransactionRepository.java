package com.example.finance_backend.repository;

import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByUserIdOrderByDateDesc(Long userId);

    List<Transaction> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    List<Transaction> findByUserIdAndTypeAndDateBetween(Long userId, TransactionType type, LocalDate start, LocalDate end);

    List<Transaction> findByUserIdAndCategoryAndTypeAndDateBetween(Long userId, String category, TransactionType type, LocalDate start, LocalDate end);
}
