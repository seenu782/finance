package com.example.finance_backend.controller;

import com.example.finance_backend.dto.BudgetRequest;
import com.example.finance_backend.dto.BudgetStatusResponse;
import com.example.finance_backend.model.User;
import com.example.finance_backend.service.BudgetService;
import com.example.finance_backend.service.CurrentUserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    @Autowired
    private BudgetService budgetService;

    @Autowired
    private CurrentUserService currentUserService;

    @GetMapping
    public ResponseEntity<List<BudgetStatusResponse>> getForMonth(
            Authentication authentication,
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) Integer year) {

        User user = currentUserService.getUser(authentication);
        LocalDate now = LocalDate.now();
        int m = (month != null) ? month : now.getMonthValue();
        int y = (year != null) ? year : now.getYear();

        return ResponseEntity.ok(budgetService.getForMonth(user, m, y));
    }

    @PostMapping
    public ResponseEntity<BudgetStatusResponse> create(Authentication authentication,
                                                         @Valid @RequestBody BudgetRequest request) {
        User user = currentUserService.getUser(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(budgetService.create(user, request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BudgetStatusResponse> update(Authentication authentication,
                                                         @PathVariable Long id,
                                                         @Valid @RequestBody BudgetRequest request) {
        User user = currentUserService.getUser(authentication);
        return ResponseEntity.ok(budgetService.update(user, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(Authentication authentication, @PathVariable Long id) {
        User user = currentUserService.getUser(authentication);
        budgetService.delete(user, id);
        return ResponseEntity.noContent().build();
    }
}
