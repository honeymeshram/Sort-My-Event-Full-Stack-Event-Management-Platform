//// src/main/java/com/sortmyevent/controller/CustomerController.java
//package com.sortmyevent.controller;
//
//import com.sortmyevent.dto.ApiResponse;
//import com.sortmyevent.dto.BookingDto;
//import com.sortmyevent.dto.IdResponse;
//import com.sortmyevent.dto.InvoiceDTO;
//import com.sortmyevent.dto.customer.BookEventRequest;
//import com.sortmyevent.entity.EventBooking;
//import com.sortmyevent.entity.Invoice;
//import com.sortmyevent.entity.Payment;
//import com.sortmyevent.entity.User;
//import com.sortmyevent.service.CustomerService;
//import com.sortmyevent.service.EventBookingService;
//
//import org.springframework.core.io.Resource;
//
//import lombok.RequiredArgsConstructor;
//
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/customer")
//@RequiredArgsConstructor
//@CrossOrigin(origins = "http://localhost:5173")
//public class CustomerController {
//
//    private final CustomerService customerService;
//    private final EventBookingService bookingService;
//
//    
//
//    @PostMapping("/book-event")
//    public IdResponse bookEvent(@RequestBody BookEventRequest req) {
//        return customerService.bookEvent(req);
//    }
////
////    @GetMapping("/my-bookings")
////    public List<EventBooking> getMyBookings() {
////        return customerService.getMyBookings();
////    }
//    
//    @GetMapping("/customer/my-bookings")
//    public ResponseEntity<List<BookingDto>> getMyBookings() {
//        User currentUser = getCurrentAuthenticatedUser();
//        List<BookingDto> bookingsDto = bookingService.getBookingsDtoForCustomer(currentUser);
//        return ResponseEntity.ok(bookingsDto);
//    }
//
//
//    @GetMapping("/invoices")
//    public List<InvoiceDTO> getMyInvoices() {
//        return customerService.getInvoicesForCurrentCustomer();
//    }
//
////
////    @PostMapping("/invoices/{invoiceId}/pay")
////    public ApiResponse payInvoice(@PathVariable Long invoiceId) {
////        return customerService.payInvoice(invoiceId);
////    }
//    @GetMapping("/invoices/{invoiceId}/download")
//    public ResponseEntity<Resource> downloadInvoice(@PathVariable Long invoiceId) {
//        return customerService.downloadInvoicePdf(invoiceId);
//    }
//
//
//    @GetMapping("/profile")
//    public User getProfile() {
//        return customerService.getCustomerProfile();
//    }
//
//    @PutMapping("/profile")
//    public ApiResponse updateProfile(@RequestBody User updated) {
//        return customerService.updateCustomerProfile(updated);
//    }
//
//    @GetMapping("/payments/pending")
//    public List<InvoiceDTO> getPendingPayments() {
//        return customerService.getPendingPaymentsForCurrentCustomer();
//    }
//    
//    @PostMapping("/invoice/{invoiceId}/pay")
//    public ApiResponse payInvoice(@PathVariable Long invoiceId) {
//        return customerService.payInvoice(invoiceId);
//    }
//
//}

package com.sortmyevent.controller;

import com.sortmyevent.dto.ApiResponse;
import com.sortmyevent.dto.BookingDto;
import com.sortmyevent.dto.IdResponse;
import com.sortmyevent.dto.InvoiceDTO;
import com.sortmyevent.dto.customer.BookEventRequest;
import com.sortmyevent.entity.User;
import com.sortmyevent.service.CustomerService;
import com.sortmyevent.service.EventBookingService;
import com.sortmyevent.repository.UserRepository;

import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    private final CustomerService customerService;
    private final EventBookingService bookingService;
    private final UserRepository userRepository; // Inject UserRepository

    @PostMapping("/book-event")
    public IdResponse bookEvent(@RequestBody BookEventRequest req) {
        return customerService.bookEvent(req);
    }

    @GetMapping("/my-bookings")
    public ResponseEntity<?> getMyBookings() {
        try {
            User currentUser = getCurrentAuthenticatedUser();
            List<BookingDto> bookingsDto = bookingService.getBookingsDtoForCustomer(currentUser);
            return ResponseEntity.ok(bookingsDto);
        } catch (Exception e) {
            e.printStackTrace(); // Log full stack trace in backend console
            return ResponseEntity.status(500).body("Internal server error: " + e.getMessage());
        }
    }

    @GetMapping("/invoices")
    public List<InvoiceDTO> getMyInvoices() {
        return customerService.getInvoicesForCurrentCustomer();
    }

    @GetMapping("/invoices/{invoiceId}/download")
    public ResponseEntity<Resource> downloadInvoice(@PathVariable Long invoiceId) {
        return customerService.downloadInvoicePdf(invoiceId);
    }

    @GetMapping("/profile")
    public User getProfile() {
        return customerService.getCustomerProfile();
    }

    @PutMapping("/profile")
    public ApiResponse updateProfile(@RequestBody User updated) {
        return customerService.updateCustomerProfile(updated);
    }

    @GetMapping("/payments/pending")
    public List<InvoiceDTO> getPendingPayments() {
        return customerService.getPendingPaymentsForCurrentCustomer();
    }

//    @PostMapping("/invoice/{invoiceId}/pay")
//    public ApiResponse payInvoice(@PathVariable Long invoiceId) {
//        return customerService.payInvoice(invoiceId);
//    }
    @PostMapping("/pay/{invoiceId}")
    public ApiResponse payInvoice(@PathVariable Long invoiceId) {
        return customerService.payInvoice(invoiceId);
    }


    // Helper method to fetch authenticated user from Spring Security context
    private User getCurrentAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("User is not authenticated");
        }
        Object principal = authentication.getPrincipal();

        if (principal instanceof User) {
            return (User) principal;
        } 
        else if (principal instanceof UserDetails) {
            String username = ((UserDetails) principal).getUsername();
            return loadUserByUsername(username);
        } 
        else {
            throw new RuntimeException("Could not extract authenticated user");
        }
    }

    // Helper function to load User entity by username from DB
    private User loadUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
    }
}


