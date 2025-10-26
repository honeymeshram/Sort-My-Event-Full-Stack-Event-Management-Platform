// src/main/java/com/sortmyevent/entity/EventType.java
package com.sortmyevent.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Entity @Table(name="event_types")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class EventType {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable=false, unique=true, length=100)
  private String name;

  @Column(length=1000)
  private String description;

  @Column(nullable=false, precision = 12, scale = 2)
  private BigDecimal basePrice;

  @ElementCollection
  @CollectionTable(name="event_type_services", joinColumns=@JoinColumn(name="event_type_id"))
  @Column(name="service_name")
  private List<String> defaultServices;
  
  
}
