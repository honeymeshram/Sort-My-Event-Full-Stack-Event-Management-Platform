// src/main/java/com/sortmyevent/dto/admin/AddEventTypeRequest.java
package com.sortmyevent.dto.admin;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class AddEventTypeRequest {
    private String name;
    private String description;
    private BigDecimal basePrice;
    private List<String> defaultServices;
}
