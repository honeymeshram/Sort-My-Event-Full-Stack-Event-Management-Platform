//// src/main/java/com/sortmyevent/controller/AdminController.java
package com.sortmyevent.controller;

import com.sortmyevent.dto.admin.PendingBookingDTO;

import com.sortmyevent.dto.*;
import com.sortmyevent.dto.admin.*;
import com.sortmyevent.dto.admin.AssignVendorRequest;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.EventType;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final AdminService adminService;

    @PostMapping("/events")
    public IdResponse addEvent(@RequestBody AddEventTypeRequest req) {
        return adminService.addEventType(req);
    }

    // Get all events (for Events tab)
    @GetMapping("/events")
    public List<EventDetailsDTO> getAllEvents() {
        return adminService.getAllEvents();
    }

    // Get pending events (for Requests tab)
    @GetMapping("/events/pending")
    public List<PendingBookingDTO> getPendingEvents() {
        return adminService.getPendingCustomerRequests();
    }



    @GetMapping("/customer-requests")
    public List<PendingBookingDTO> getCustomerRequests() {
        return adminService.getPendingCustomerRequests();
    }
    
    @PatchMapping("/events/{eventId}/approve")
    public ApiResponse approveEvent(@PathVariable Long eventId) {
        return adminService.approveEvent(eventId);
    }

    @PatchMapping("/events/{eventId}/reject")
    public ApiResponse rejectEvent(@PathVariable Long eventId) {
        return adminService.rejectEvent(eventId);
    }


//    @PutMapping("/approve/{eventId}")
//    public ApiResponse approveEvent(@PathVariable Long eventId) {
//        return adminService.approveEvent(eventId);
//    }

//    @PostMapping("/assign-vendor")
//    public ApiResponse assignVendor(@RequestBody AssignVendorRequest req) {
//        return adminService.assignVendor(req);
//    }

    @PostMapping("/generate-bill/{eventId}")
    public ApiResponse generateBill(@PathVariable Long eventId) {
        return adminService.generateBill(eventId);
    }
 // Generate invoice for an approved event
    @PostMapping("/events/{eventId}/invoice")
    public ApiResponse generateEventInvoice(@PathVariable Long eventId, @RequestBody(required = false) InvoiceRequest req) {
        // Only works if event is APPROVED; generate and save invoice; optionally use req.getNote()
        return adminService.generateInvoiceForEvent(eventId, req);
    }

    // Download invoice PDF by id (returns a file)
    @GetMapping("/invoices/{invoiceId}/download")
    public ResponseEntity<Resource> downloadInvoice(@PathVariable Long invoiceId) {
        return adminService.downloadInvoicePdf(invoiceId);
    }

    
    @GetMapping("/vendors")
    public List<User> getAllVendors() {
        return adminService.getAllVendors();
    }

    @PostMapping("/pay-vendor/{vendorId}")
    public ApiResponse payVendor(@PathVariable Long vendorId) {
        return adminService.payVendor(vendorId);
    }

    @GetMapping("/profile")
    public User getProfile() {
        return adminService.getAdminProfile();
    }

    @PutMapping("/profile")
    public ApiResponse updateProfile(@RequestBody User updated) {
        return adminService.updateAdminProfile(updated);
    }

    // Added endpoint for invoices
    @GetMapping("/invoices")
    public List<InvoiceDTO> getAllInvoices() {
        return adminService.getAllInvoiceDTOs();
    }

    @PostMapping("/assignments")
    public ApiResponse assignVendor(@RequestBody AssignVendorRequest req) {
        return adminService.assignVendor(req);
    }

}
