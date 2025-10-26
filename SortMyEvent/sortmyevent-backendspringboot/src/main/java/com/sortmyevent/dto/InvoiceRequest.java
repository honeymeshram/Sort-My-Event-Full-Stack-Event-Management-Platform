package com.sortmyevent.dto;

import lombok.Data;

@Data
public class InvoiceRequest {
    private String note; // an optional note the admin can attach when generating
    // add fields if your business logic needs (e.g. custom amount, discount, etc.)
}
