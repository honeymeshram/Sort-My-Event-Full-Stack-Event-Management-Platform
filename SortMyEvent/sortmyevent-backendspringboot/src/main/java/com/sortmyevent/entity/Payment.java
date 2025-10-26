// src/main/java/com/sortmyevent/entity/Payment.java
package com.sortmyevent.entity;

import com.sortmyevent.entity.enums.*;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity @Table(name="payments")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Payment {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Enumerated(EnumType.STRING)
  @Column(nullable=false)
  private PaymentType type; // CUSTOMER or VENDOR

  // For CUSTOMER payments
  @ManyToOne @JoinColumn(name="booking_id")
  private EventBooking booking;

  // For VENDOR payouts
  @ManyToOne @JoinColumn(name="vendor_id")
  private User vendor;

  @Column(precision=12, scale=2, nullable=false)
  private BigDecimal amount;

  @Enumerated(EnumType.STRING)
  @Column(nullable=false)
  private PaymentStatus status;

  private String reference; // dummy txn id, UTR, etc.
  private String note;

  private OffsetDateTime updatedAt;
}

