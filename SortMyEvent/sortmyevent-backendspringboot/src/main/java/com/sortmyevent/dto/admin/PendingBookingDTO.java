// src/main/java/com/sortmyevent/dto/admin/PendingBookingDTO.java
package com.sortmyevent.dto.admin;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class PendingBookingDTO {
    private Long id;
    private String customerFullName;
    private String customerUsername;
    private String customerEmail;
    private String customerPhone;
    private String customerAddress;
    private String eventType;
    private LocalDate eventDate;
    private BigDecimal budget;
    private List<String> servicesNeeded;
}
