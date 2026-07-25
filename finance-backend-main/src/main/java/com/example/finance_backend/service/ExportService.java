package com.example.finance_backend.service;

import com.example.finance_backend.model.Transaction;
import com.example.finance_backend.model.TransactionType;
import com.example.finance_backend.model.User;
import com.example.finance_backend.repository.TransactionRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.TextStyle;
import java.util.List;
import java.util.Locale;

@Service
public class ExportService {

    @Autowired
    private TransactionRepository transactionRepository;

    public byte[] exportCsv(User user, int month, int year) throws IOException {
        YearMonth ym = YearMonth.of(year, month);
        List<Transaction> transactions = transactionRepository
                .findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), ym.atDay(1), ym.atEndOfMonth());

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (CSVPrinter printer = new CSVPrinter(new OutputStreamWriter(out),
                CSVFormat.DEFAULT.builder()
                        .setHeader("Date", "Type", "Category", "Amount", "Description")
                        .build())) {

            for (Transaction t : transactions) {
                printer.printRecord(t.getDate(), t.getType(), t.getCategory(), t.getAmount(), t.getDescription());
            }
            printer.flush();
        }
        return out.toByteArray();
    }

    public byte[] exportPdf(User user, int month, int year) throws DocumentException {
        YearMonth ym = YearMonth.of(year, month);
        List<Transaction> transactions = transactionRepository
                .findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), ym.atDay(1), ym.atEndOfMonth());

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);
        document.open();

        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16);
        Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11, Color.WHITE);
        Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 10);

        String monthName = ym.getMonth().getDisplayName(TextStyle.FULL, Locale.ENGLISH);
        Paragraph title = new Paragraph("Expense Report - " + monthName + " " + year, titleFont);
        title.setSpacingAfter(4);
        document.add(title);

        Paragraph subtitle = new Paragraph("Account: " + user.getUsername(), bodyFont);
        subtitle.setSpacingAfter(12);
        document.add(subtitle);

        PdfPTable table = new PdfPTable(new float[]{2f, 1.5f, 2.5f, 1.5f, 3.5f});
        table.setWidthPercentage(100);

        for (String col : new String[]{"Date", "Type", "Category", "Amount", "Description"}) {
            PdfPCell cell = new PdfPCell(new Phrase(col, headerFont));
            cell.setBackgroundColor(new Color(41, 98, 255));
            cell.setPadding(6);
            table.addCell(cell);
        }

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;

        for (Transaction t : transactions) {
            table.addCell(new PdfPCell(new Phrase(t.getDate().toString(), bodyFont)));
            table.addCell(new PdfPCell(new Phrase(t.getType().toString(), bodyFont)));
            table.addCell(new PdfPCell(new Phrase(t.getCategory(), bodyFont)));
            table.addCell(new PdfPCell(new Phrase(t.getAmount().toString(), bodyFont)));
            table.addCell(new PdfPCell(new Phrase(t.getDescription() == null ? "" : t.getDescription(), bodyFont)));

            if (t.getType() == TransactionType.INCOME) {
                totalIncome = totalIncome.add(t.getAmount());
            } else {
                totalExpense = totalExpense.add(t.getAmount());
            }
        }

        document.add(table);

        Paragraph spacer = new Paragraph(" ");
        spacer.setSpacingBefore(10);
        document.add(spacer);

        Font summaryFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11);
        document.add(new Paragraph("Total Income: " + totalIncome, summaryFont));
        document.add(new Paragraph("Total Expense: " + totalExpense, summaryFont));
        document.add(new Paragraph("Net Balance: " + totalIncome.subtract(totalExpense), summaryFont));

        document.close();
        return out.toByteArray();
    }
}
