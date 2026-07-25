package com.example.finance_backend.dto;

import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.TransactionType;

import java.math.BigDecimal;
import java.time.LocalDate;

public class TransactionResponse {
    private Long id;
    private TransactionType type;
    private String category;
    private BigDecimal amount;
    private LocalDate date;
    private String description;

    public TransactionResponse(Transaction t) {
        this.id = t.getId();
        this.type = t.getType();
        this.category = t.getCategory();
        this.amount = t.getAmount();
        this.date = t.getDate();
        this.description = t.getDescription();
    }

    public Long getId() { return id; }
    public TransactionType getType() { return type; }
    public String getCategory() { return category; }
    public BigDecimal getAmount() { return amount; }
    public LocalDate getDate() { return date; }
    public String getDescription() { return description; }
}
