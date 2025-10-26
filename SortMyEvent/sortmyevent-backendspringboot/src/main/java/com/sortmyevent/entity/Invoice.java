// src/main/java/com/sortmyevent/entity/Invoice.java
package com.sortmyevent.entity;

import com.sortmyevent.entity.enums.InvoiceStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity @Table(name="invoices")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Invoice {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @OneToOne @JoinColumn(name="booking_id", unique=true)
  private EventBooking booking;

  @Column(precision=12, scale=2, nullable=false)
  private BigDecimal total;

  @Enumerated(EnumType.STRING)
  @Column(nullable=false)
  private InvoiceStatus status;

  // Store generated PDF file path or URL
  private String pdfUrl;

  private OffsetDateTime createdAt;
  private OffsetDateTime paidAt;
}

