// src/main/java/com/sortmyevent/dto/admin/AssignVendorRequest.java
package com.sortmyevent.dto.admin;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class AssignVendorRequest {
    private Long eventId;
    private String serviceName;
    private Long vendorId;
    private BigDecimal payoutAmount;
    private String service;
}
