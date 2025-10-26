package com.sortmyevent.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class EventDetailsDTO {
    private Long id;
    private String customerFullName;
    private String customerUsername;
    private String customerEmail;
    private String customerPhone;
    private String customerAddress;
    private String eventType;
    private LocalDate eventDate;
    private String status;
    private BigDecimal budget;
    private List<String> servicesNeeded;
    private List<AssignedVendorDTO> assignedVendors;
    private InvoiceDTO invoice;

    @Data
    public static class AssignedVendorDTO {
        private Long vendorId;
        private String vendorName;
        private String service;
    }

    @Data
    public static class InvoiceDTO {
        private Long id;
        private String status;
        private BigDecimal total;
        private String pdfUrl;
    }
}
