package com.example.finance_backend.service;

import com.example.finance_backend.dto.TransactionRequest;
import com.example.finance_backend.dto.TransactionResponse;
import com.example.finance_backend.exception.ResourceNotFoundException;
import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.User;
import com.example.finance_backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    public List<TransactionResponse> getAll(User user) {
        return transactionRepository.findByUserIdOrderByDateDesc(user.getId())
                .stream().map(TransactionResponse::new).collect(Collectors.toList());
    }

    public List<TransactionResponse> getByDateRange(User user, LocalDate start, LocalDate end) {
        return transactionRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end)
                .stream().map(TransactionResponse::new).collect(Collectors.toList());
    }

    public TransactionResponse create(User user, TransactionRequest request) {
        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setType(request.getType());
        transaction.setCategory(request.getCategory());
        transaction.setAmount(request.getAmount());
        transaction.setDate(request.getDate());
        transaction.setDescription(request.getDescription());

        return new TransactionResponse(transactionRepository.save(transaction));
    }

    public TransactionResponse update(User user, Long id, TransactionRequest request) {
        Transaction transaction = findOwned(user, id);

        transaction.setType(request.getType());
        transaction.setCategory(request.getCategory());
        transaction.setAmount(request.getAmount());
        transaction.setDate(request.getDate());
        transaction.setDescription(request.getDescription());

        return new TransactionResponse(transactionRepository.save(transaction));
    }

    public void delete(User user, Long id) {
        Transaction transaction = findOwned(user, id);
        transactionRepository.delete(transaction);
    }

    private Transaction findOwned(User user, Long id) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transaction not found with id: " + id));

        if (!transaction.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Transaction not found with id: " + id);
        }
        return transaction;
    }
}
