// src/main/java/com/sortmyevent/entity/EventBooking.java
package com.sortmyevent.entity;

import com.sortmyevent.entity.enums.BookingStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

@Entity @Table(name="event_bookings")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class EventBooking {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(optional=false) @JoinColumn(name="customer_id")
  private User customer;

  @ManyToOne(optional=false) @JoinColumn(name="event_type_id")
  private EventType eventType;

  @Column(nullable=false)
  private LocalDate eventDate;

  @Column(nullable=false)
  private String location;

  @Column(precision=12, scale=2)
  private BigDecimal budget;

  @ElementCollection
  @CollectionTable(name="booking_services", joinColumns=@JoinColumn(name="booking_id"))
  @Column(name="service_name")
  private List<String> servicesNeeded;

  @Enumerated(EnumType.STRING)
  @Column(nullable=false)
  private BookingStatus status;

  // Calculated on backend (immutable from client)
  @Column(precision=12, scale=2)
  private BigDecimal totalCost;

  private OffsetDateTime createdAt;
  private OffsetDateTime updatedAt;
  private OffsetDateTime approvedAt;
  private OffsetDateTime completedAt;
  
  @OneToMany(mappedBy = "booking")
  private List<AssignedService> assignedServices;

}
