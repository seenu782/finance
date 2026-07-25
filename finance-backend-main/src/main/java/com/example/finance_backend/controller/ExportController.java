package com.example.finance_backend.controller;

import com.example.finance_backend.model.User;
import com.example.finance_backend.service.CurrentUserService;
import com.example.finance_backend.service.ExportService;
import com.lowagie.text.DocumentException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/export")
public class ExportController {

    @Autowired
    private ExportService exportService;

    @Autowired
    private CurrentUserService currentUserService;

    @GetMapping("/csv")
    public ResponseEntity<byte[]> exportCsv(Authentication authentication,
                                             @RequestParam(required = false) Integer month,
                                             @RequestParam(required = false) Integer year) throws IOException {
        User user = currentUserService.getUser(authentication);
        LocalDate now = LocalDate.now();
        int m = (month != null) ? month : now.getMonthValue();
        int y = (year != null) ? year : now.getYear();

        byte[] csvBytes = exportService.exportCsv(user, m, y);
        String filename = "expense-report-" + y + "-" + String.format("%02d", m) + ".csv";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename(filename).build().toString())
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvBytes);
    }

    @GetMapping("/pdf")
    public ResponseEntity<byte[]> exportPdf(Authentication authentication,
                                             @RequestParam(required = false) Integer month,
                                             @RequestParam(required = false) Integer year) throws DocumentException {
        User user = currentUserService.getUser(authentication);
        LocalDate now = LocalDate.now();
        int m = (month != null) ? month : now.getMonthValue();
        int y = (year != null) ? year : now.getYear();

        byte[] pdfBytes = exportService.exportPdf(user, m, y);
        String filename = "expense-report-" + y + "-" + String.format("%02d", m) + ".pdf";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename(filename).build().toString())
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
