package com.sortmyevent.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookingDto {
  private Long id;
  private String customerName;
  private String eventTypeName;
  private LocalDate eventDate;
  private String location;
  private BigDecimal budget;
  private String status;
}
