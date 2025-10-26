package com.sortmyevent.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Data
public class InvoiceDTO {
    private Long id;
    private Long eventId;
    private String eventType;
    private String customerName;

    private BigDecimal total;
    private String status; // "UNPAID", "PAID"
    private OffsetDateTime createdAt;
    private OffsetDateTime paidAt;

    private String pdfUrl; // for downloading the invoice PDF

    // Optionally: add other fields your UI needs (e.g. Booking info, note, etc.)
}
