package com.sortmyevent.dto;

import lombok.Data;

@Data
public class AssignVendorRequest {
    private Long eventId;
    private Long vendorId;
}
