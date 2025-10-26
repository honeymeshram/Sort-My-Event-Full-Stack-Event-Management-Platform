// src/main/java/com/sortmyevent/entity/AssignedService.java
package com.sortmyevent.entity;

import com.sortmyevent.entity.enums.ServiceAssignmentStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity @Table(name="assigned_services")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AssignedService {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(optional=false) @JoinColumn(name="booking_id")
  private EventBooking booking;

  @Column(nullable=false)
  private String serviceName;

  @ManyToOne(optional=false) @JoinColumn(name="vendor_id")
  private User vendor; // must have role VENDOR

  @Enumerated(EnumType.STRING)
  @Column(nullable=false)
  private ServiceAssignmentStatus status;

  // What admin expects to pay the vendor for this service
  @Column(precision=12, scale=2)
  private BigDecimal payoutAmount;
}
