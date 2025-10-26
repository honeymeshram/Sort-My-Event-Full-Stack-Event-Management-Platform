// src/main/java/com/sortmyevent/dto/customer/BookEventRequest.java
package com.sortmyevent.dto.customer;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class BookEventRequest {
    private Long eventTypeId;
    private LocalDate eventDate;
    private String location;
    private BigDecimal budget;
    private List<String> servicesNeeded;
}
