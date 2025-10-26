// src/main/java/com/sortmyevent/service/InvoiceService.java
package com.sortmyevent.service;

import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.enums.InvoiceStatus;
import com.sortmyevent.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Service
@RequiredArgsConstructor
public class InvoiceService {
    private final InvoiceRepository invoiceRepository;

    public Invoice generateInvoice(EventBooking booking, BigDecimal total) {
        Invoice invoice = Invoice.builder()
                .booking(booking)
                .total(total)
                .status(InvoiceStatus.UNPAID)
                .createdAt(OffsetDateTime.now())
                .build();
        return invoiceRepository.save(invoice);
    }

    public Invoice getByBooking(EventBooking booking) {
        return invoiceRepository.findByBooking(booking)
                .orElseThrow(() -> new RuntimeException("Invoice not found for booking"));
    }

    public Invoice markPaid(Long invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
        invoice.setStatus(InvoiceStatus.PAID);
        invoice.setPaidAt(OffsetDateTime.now());
        return invoiceRepository.save(invoice);
    }
}
