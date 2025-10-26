package com.sortmyevent.service.impl;

import com.sortmyevent.dto.ApiResponse;
import com.sortmyevent.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.sortmyevent.dto.IdResponse;
import com.sortmyevent.dto.InvoiceDTO;
import com.sortmyevent.dto.customer.BookEventRequest;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.EventType;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.BookingStatus;
import com.sortmyevent.entity.enums.InvoiceStatus;
import com.sortmyevent.entity.enums.PaymentStatus;
import com.sortmyevent.repository.EventBookingRepository;
import com.sortmyevent.repository.EventTypeRepository;
import com.sortmyevent.repository.InvoiceRepository;
import com.sortmyevent.repository.PaymentRepository;
import com.sortmyevent.repository.UserRepository;
import com.sortmyevent.service.CustomerService;
import org.springframework.core.io.UrlResource;

import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.stream.Collectors;
import java.nio.file.Paths;


@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;
    private final EventBookingRepository eventBookingRepository;
    private final EventTypeRepository eventTypeRepository;
    private final InvoiceRepository invoiceRepository;
    @Override
    public IdResponse bookEvent(BookEventRequest req) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User customer = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        EventType eventType = eventTypeRepository.findById(req.getEventTypeId())
            .orElseThrow(() -> new RuntimeException("Event type not found"));

        EventBooking booking = EventBooking.builder()
            .customer(customer)
            .eventType(eventType)
            .eventDate(req.getEventDate())
            .location(req.getLocation())
            .budget(req.getBudget())
            .servicesNeeded(req.getServicesNeeded())
            .status(BookingStatus.PENDING)
            .createdAt(OffsetDateTime.now())
            .build();

        EventBooking savedBooking = eventBookingRepository.save(booking);

        return new IdResponse(savedBooking.getId());
    }

    @Override
    public List<EventBooking> getMyBookings() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User customer = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        return eventBookingRepository.findByCustomer(customer);
    }

    @Override
    public Invoice getInvoice(Long eventId) {
        // Placeholder: Implement your logic to fetch invoice related to the event
        return null;
    }

    @Override
    public ApiResponse payForEvent(Long eventId) {
        // Placeholder: Implement your payment processing logic here
        return null;
    }

    @Override
    public User getCustomerProfile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        return userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    @Override
    public ApiResponse updateCustomerProfile(User updated) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User existing = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        existing.setFullName(updated.getFullName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setAddress(updated.getAddress());
        // Add other updatable fields if necessary

        userRepository.save(existing);
        return new ApiResponse(true, "Profile updated successfully");
    }

    @Override
    public List<Payment> getPendingPayments() {
        return paymentRepository.findByStatus(PaymentStatus.PENDING);
    }
    

@Override
public ResponseEntity<Resource> downloadInvoicePdf(Long invoiceId) {
    Invoice invoice = invoiceRepository.findById(invoiceId)
            .orElseThrow(() -> new RuntimeException("Invoice not found"));

    if(invoice.getPdfUrl() == null) {
        throw new RuntimeException("Invoice PDF not available");
    }
    // Example assumes FileStorageService, or you could do:
    Resource resource;
    try {
        resource = new UrlResource(Paths.get(invoice.getPdfUrl()).toUri());
        if (!resource.exists()) {
            throw new RuntimeException("File not found: " + invoice.getPdfUrl());
        }
    } catch (Exception ex) {
        throw new RuntimeException("Error loading file: " + invoice.getPdfUrl(), ex);
    }

    return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice_" + invoiceId + ".pdf")
            .body(resource);
}

@Override
public List<InvoiceDTO> getInvoicesForCurrentCustomer() {
    // Get the currently authenticated user
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    String username = auth.getName(); // Or get user ID depending on your logic
    User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"));

    // Find all invoices by this user's bookings
    List<Invoice> invoices = invoiceRepository.findByBooking_Customer_Id(user.getId());

    // Map to DTOs
    return invoices.stream().map(invoice -> {
        InvoiceDTO dto = new InvoiceDTO();
        dto.setId(invoice.getId());
        dto.setEventId(invoice.getBooking().getId());
        dto.setEventType(invoice.getBooking().getEventType().getName());
        dto.setCustomerName(user.getFullName());
        dto.setTotal(invoice.getTotal());
        dto.setStatus(invoice.getStatus().name());
        dto.setCreatedAt(invoice.getCreatedAt());
        dto.setPaidAt(invoice.getPaidAt());
        dto.setPdfUrl(invoice.getPdfUrl());
        return dto;
    }).collect(java.util.stream.Collectors.toList());
}
@Override
public ApiResponse payInvoice(Long invoiceId) {
    Invoice invoice = invoiceRepository.findById(invoiceId)
            .orElseThrow(() -> new RuntimeException("Invoice not found"));
    if (invoice.getStatus() == InvoiceStatus.PAID) {
        return new ApiResponse(false, "Invoice is already paid");
    }
    invoice.setStatus(InvoiceStatus.PAID);
    invoice.setPaidAt(java.time.OffsetDateTime.now());
    invoiceRepository.save(invoice);
    return new ApiResponse(true, "Invoice marked as paid");
}
//CustomerServiceImpl.java
@Override
public List<InvoiceDTO> getPendingPaymentsForCurrentCustomer() {
 Authentication auth = SecurityContextHolder.getContext().getAuthentication();
 String username = auth.getName();
 User user = userRepository.findByUsername(username)
     .orElseThrow(() -> new UsernameNotFoundException("User not found"));

 List<Invoice> pendingInvoices = invoiceRepository
     .findByStatusAndBooking_Customer_Id(InvoiceStatus.UNPAID, user.getId());

 return pendingInvoices.stream().map(invoice -> {
     InvoiceDTO dto = new InvoiceDTO();
     dto.setId(invoice.getId());
     dto.setEventId(invoice.getBooking().getId());
     dto.setEventType(invoice.getBooking().getEventType().getName());
     dto.setCustomerName(user.getFullName());
     dto.setTotal(invoice.getTotal());
     dto.setStatus(invoice.getStatus().name());
     dto.setCreatedAt(invoice.getCreatedAt());
     dto.setPaidAt(invoice.getPaidAt());
     dto.setPdfUrl(invoice.getPdfUrl());
     // add more fields if needed
     return dto;
 }).collect(Collectors.toList());
}

}
