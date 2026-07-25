package com.example.finance_backend.controller;

import com.example.finance_backend.dto.TransactionRequest;
import com.example.finance_backend.dto.TransactionResponse;
import com.example.finance_backend.model.User;
import com.example.finance_backend.service.CurrentUserService;
import com.example.finance_backend.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @Autowired
    private CurrentUserService currentUserService;

    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getAll(
            Authentication authentication,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {

        User user = currentUserService.getUser(authentication);

        if (start != null && end != null) {
            return ResponseEntity.ok(transactionService.getByDateRange(user, start, end));
        }
        return ResponseEntity.ok(transactionService.getAll(user));
    }

    @PostMapping
    public ResponseEntity<TransactionResponse> create(Authentication authentication,
                                                        @Valid @RequestBody TransactionRequest request) {
        User user = currentUserService.getUser(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(transactionService.create(user, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TransactionResponse> update(Authentication authentication,
                                                        @PathVariable Long id,
                                                        @Valid @RequestBody TransactionRequest request) {
        User user = currentUserService.getUser(authentication);
        return ResponseEntity.ok(transactionService.update(user, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(Authentication authentication, @PathVariable Long id) {
        User user = currentUserService.getUser(authentication);
        transactionService.delete(user, id);
        return ResponseEntity.noContent().build();
    }
}
