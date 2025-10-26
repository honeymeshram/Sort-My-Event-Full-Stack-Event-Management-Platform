package com.sortmyevent.service;
import com.sortmyevent.dto.*;
import com.sortmyevent.dto.admin.*;
import com.sortmyevent.dto.admin.AssignVendorRequest;
import com.sortmyevent.entity.EventType;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.User;
import java.util.List;
import org.springframework.core.io.Resource; // Add for file responses
import org.springframework.http.ResponseEntity; // Add for file downloads

public interface AdminService {
    IdResponse addEventType(AddEventTypeRequest req);
    List<EventType> getAllEventTypes();
    List<PendingBookingDTO> getPendingCustomerRequests();
    ApiResponse approveEvent(Long eventId);
    ApiResponse assignVendor(AssignVendorRequest req);
    ApiResponse generateBill(Long eventId);
    List<User> getAllVendors();
    ApiResponse payVendor(Long vendorId);
    User getAdminProfile();
    ApiResponse updateAdminProfile(User updated);
    ApiResponse rejectEvent(Long eventId);
    

    ApiResponse payInvoice(Long invoiceId);

    List<Invoice> getAllInvoices();

    // Invoices endpoints
    List<InvoiceDTO> getAllInvoiceDTOs(); // ← For admin billing tab (DTOs not entity)
    List<EventDetailsDTO> getAllEvents();

    // Invoice generation and download
    ApiResponse generateInvoiceForEvent(Long eventId, InvoiceRequest req);
    ResponseEntity<Resource> downloadInvoicePdf(Long invoiceId);
}
