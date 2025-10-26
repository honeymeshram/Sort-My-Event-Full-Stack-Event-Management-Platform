package com.sortmyevent.service;

import com.sortmyevent.dto.*;
import com.sortmyevent.dto.customer.*;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;

import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import java.util.List;

public interface CustomerService {
    IdResponse bookEvent(BookEventRequest req);
    List<EventBooking> getMyBookings();
    Invoice getInvoice(Long eventId); // Optionally deprecate if using getAll for UI
    ApiResponse payForEvent(Long eventId); // Keep if UI still uses it

    User getCustomerProfile();
    ApiResponse updateCustomerProfile(User updated);
    List<Payment> getPendingPayments();

    // --- New for complete billing integration ---

    List<InvoiceDTO> getInvoicesForCurrentCustomer(); // For customer billing tab
    ApiResponse payInvoice(Long invoiceId); // Customer pays specific invoice
    ResponseEntity<Resource> downloadInvoicePdf(Long invoiceId); // Download PDF
 // CustomerService.java
    List<InvoiceDTO> getPendingPaymentsForCurrentCustomer();

}
