////package com.sortmyevent.service.impl;
////
////import com.sortmyevent.dto.ApiResponse;
////import com.sortmyevent.dto.EventDetailsDTO;
////import com.sortmyevent.dto.IdResponse;
////import com.sortmyevent.dto.admin.AddEventTypeRequest;
////import com.sortmyevent.dto.admin.AssignVendorRequest;
////import com.sortmyevent.dto.admin.PendingBookingDTO;
////import com.sortmyevent.entity.*;
////import com.sortmyevent.entity.enums.BookingStatus;
////import com.sortmyevent.entity.enums.InvoiceStatus;
////import com.sortmyevent.entity.enums.PaymentStatus;
////import com.sortmyevent.entity.enums.PaymentType;
////import com.sortmyevent.repository.*;
////import com.sortmyevent.service.AdminService;
////import lombok.RequiredArgsConstructor;
////import org.springframework.security.core.Authentication;
////import org.springframework.security.core.context.SecurityContextHolder;
////import org.springframework.security.core.userdetails.UsernameNotFoundException;
////import org.springframework.stereotype.Service;
////
////import java.math.BigDecimal;
////import java.time.OffsetDateTime;
////import java.util.ArrayList;
////import java.util.List;
////import java.util.stream.Collectors;
////
////@Service
////@RequiredArgsConstructor
////public class AdminServiceImpl implements AdminService {
////
////    private final InvoiceRepository invoiceRepository;
////    private final EventTypeRepository eventTypeRepository;
////    private final EventBookingRepository eventBookingRepository;
////    private final AssignedServiceRepository assignedServiceRepository; // Add this new repo
////    private final UserRepository userRepository;
////    private final PaymentRepository paymentRepository;
////
////    @Override
////    public IdResponse addEventType(AddEventTypeRequest req) {
////        if (eventTypeRepository.existsByNameIgnoreCase(req.getName())) {
////            throw new RuntimeException("Event type already exists");
////        }
////        EventType eventType = EventType.builder()
////                .name(req.getName())
////                .description(req.getDescription())
////                .basePrice(req.getBasePrice())
////                .defaultServices(req.getDefaultServices())
////                .build();
////        EventType saved = eventTypeRepository.save(eventType);
////        return new IdResponse(saved.getId());
////    }
////
////    @Override
////    public List<EventType> getAllEventTypes() {
////        return eventTypeRepository.findAll();
////    }
////
////    @Override
////    public ApiResponse approveEvent(Long eventId) {
////        EventBooking booking = eventBookingRepository.findById(eventId)
////                .orElseThrow(() -> new RuntimeException("Booking not found"));
////        if (booking.getStatus() != BookingStatus.PENDING) {
////            return new ApiResponse(false, "Event is not in a pending state");
////        }
////        booking.setStatus(BookingStatus.APPROVED);
////        booking.setApprovedAt(OffsetDateTime.now());
////        eventBookingRepository.save(booking);
////        return new ApiResponse(true, "Event approved successfully");
////    }
////
////    @Override
////    public ApiResponse assignVendor(AssignVendorRequest req) {
////        EventBooking booking = eventBookingRepository.findById(req.getEventId())
////                .orElseThrow(() -> new RuntimeException("Booking not found"));
////        if (booking.getStatus() != BookingStatus.APPROVED) {
////            return new ApiResponse(false, "Event must be approved before vendor assignment");
////        }
////        User vendor = userRepository.findById(req.getVendorId())
////                .orElseThrow(() -> new RuntimeException("Vendor not found"));
////        if (vendor.getRole() != User.Role.VENDOR) {
////            return new ApiResponse(false, "User is not a vendor");
////        }
////        // Assign vendor logic based on your AssignedService entity should go here
////        // For now, you can create an AssignedService entry if needed or your own logic
////
////        booking.setStatus(BookingStatus.VENDOR_ASSIGNED);
////        eventBookingRepository.save(booking);
////        return new ApiResponse(true, "Vendor assigned successfully");
////    }
////
////    @Override
////    public ApiResponse generateBill(Long eventId) {
////        EventBooking booking = eventBookingRepository.findById(eventId)
////                .orElseThrow(() -> new RuntimeException("Booking not found"));
////
////        Invoice existingInvoice = invoiceRepository.findByBooking(booking).orElse(null);
////        if (existingInvoice != null) {
////            return new ApiResponse(false, "Invoice already generated for this booking");
////        }
////
////        BigDecimal totalCost = booking.getEventType().getBasePrice(); // Simplified; add services cost if needed
////
////        Invoice invoice = Invoice.builder()
////                .booking(booking)
////                .total(totalCost)
////                .status(InvoiceStatus.UNPAID)
////                .createdAt(OffsetDateTime.now())
////                .build();
////        invoiceRepository.save(invoice);
////
////        return new ApiResponse(true, "Invoice generated successfully");
////    }
////
////    @Override
////    public List<User> getAllVendors() {
////        return userRepository.findAll().stream()
////                .filter(user -> user.getRole() == User.Role.VENDOR)
////                .collect(Collectors.toList());
////    }
////
////    @Override
////    public ApiResponse payVendor(Long vendorId) {
////        User vendor = userRepository.findById(vendorId)
////                .orElseThrow(() -> new RuntimeException("Vendor not found"));
////        if (vendor.getRole() != User.Role.VENDOR) {
////            return new ApiResponse(false, "User is not a vendor");
////        }
////        List<Payment> payments = paymentRepository.findByTypeAndVendor(PaymentType.VENDOR, vendor);
////
////        boolean anyPendingPaid = false;
////        for (Payment payment : payments) {
////            if (payment.getStatus() == PaymentStatus.PENDING) {
////                payment.setStatus(PaymentStatus.SUCCESS);
////                payment.setUpdatedAt(OffsetDateTime.now());
////                paymentRepository.save(payment);
////                anyPendingPaid = true;
////            }
////        }
////        if (anyPendingPaid) {
////            return new ApiResponse(true, "Vendor payments processed successfully");
////        } else {
////            return new ApiResponse(false, "No pending payments for vendor");
////        }
////    }
////
////    @Override
////    public User getAdminProfile() {
////        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
////        String username = auth.getName();
////        return userRepository.findByUsername(username)
////                .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));
////    }
////
////    @Override
////    public ApiResponse updateAdminProfile(User updated) {
////        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
////        String username = auth.getName();
////        User existing = userRepository.findByUsername(username)
////                .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));
////
////        existing.setFullName(updated.getFullName());
////        existing.setEmail(updated.getEmail());
////        existing.setPhone(updated.getPhone());
////        existing.setAddress(updated.getAddress());
////
////        userRepository.save(existing);
////        return new ApiResponse(true, "Admin profile updated successfully");
////    }
////
////    @Override
////    public List<Invoice> getAllInvoices() {
////        return invoiceRepository.findAll();
////    }
////
////    @Override
////    public List<PendingBookingDTO> getPendingCustomerRequests() {
////        List<EventBooking> bookings = eventBookingRepository.findByStatus(BookingStatus.PENDING);
////        return bookings.stream().map(b -> {
////            PendingBookingDTO dto = new PendingBookingDTO();
////            dto.setId(b.getId());
////            dto.setCustomerFullName(b.getCustomer().getFullName());
////            dto.setCustomerUsername(b.getCustomer().getUsername());
////            dto.setCustomerEmail(b.getCustomer().getEmail());
////            dto.setCustomerPhone(b.getCustomer().getPhone());
////            dto.setCustomerAddress(b.getCustomer().getAddress());
////            dto.setEventType(b.getEventType().getName());
////            dto.setEventDate(b.getEventDate());
////            dto.setBudget(b.getBudget());
////            dto.setServicesNeeded(b.getServicesNeeded());
////            return dto;
////        }).collect(Collectors.toList());
////    }
////
////    @Override
////    public ApiResponse rejectEvent(Long eventId) {
////        EventBooking booking = eventBookingRepository.findById(eventId)
////                .orElseThrow(() -> new RuntimeException("Booking not found"));
////        if (booking.getStatus() != BookingStatus.PENDING) {
////            return new ApiResponse(false, "Only pending events can be rejected");
////        }
////        booking.setStatus(BookingStatus.REJECTED);
////        eventBookingRepository.save(booking);
////        return new ApiResponse(true, "Event rejected successfully");
////    }
////
////    @Override
////    public List<EventDetailsDTO> getAllEvents() {
////        List<EventBooking> bookings = eventBookingRepository.findAll();
////
////        List<EventDetailsDTO> events = new ArrayList<>();
////        for (EventBooking booking : bookings) {
////            EventDetailsDTO dto = new EventDetailsDTO();
////            dto.setId(booking.getId());
////            dto.setCustomerFullName(booking.getCustomer().getFullName());
////            dto.setCustomerUsername(booking.getCustomer().getUsername());
////            dto.setCustomerEmail(booking.getCustomer().getEmail());
////            dto.setCustomerPhone(booking.getCustomer().getPhone());
////            dto.setCustomerAddress(booking.getCustomer().getAddress());
////            dto.setEventType(booking.getEventType().getName());
////            dto.setEventDate(booking.getEventDate());
////            dto.setStatus(booking.getStatus().name());
////            dto.setBudget(booking.getBudget());
////            dto.setServicesNeeded(booking.getServicesNeeded());
////
////            // Fetch assigned services for this booking
////            List<AssignedService> assignments = assignedServiceRepository.findByBookingId(booking.getId());
////
////            // Map to DTO
////            List<EventDetailsDTO.AssignedVendorDTO> assignedVendors = assignments.stream().map(as -> {
////                EventDetailsDTO.AssignedVendorDTO avdto = new EventDetailsDTO.AssignedVendorDTO();
////                avdto.setVendorId(as.getVendor().getId());
////                avdto.setVendorName(as.getVendor().getCompanyName() != null
////                        ? as.getVendor().getCompanyName() : as.getVendor().getFullName());
////                avdto.setService(as.getServiceName());
////                return avdto;
////            }).collect(Collectors.toList());
////            dto.setAssignedVendors(assignedVendors);
////
////            // Map invoice if exists
////            Invoice invoice = invoiceRepository.findByBooking(booking).orElse(null);
////            if (invoice != null) {
////                EventDetailsDTO.InvoiceDTO invdto = new EventDetailsDTO.InvoiceDTO();
////                invdto.setId(invoice.getId());
////                invdto.setStatus(invoice.getStatus().name());
////                invdto.setTotal(invoice.getTotal());
////                invdto.setPdfUrl(invoice.getPdfUrl());
////                dto.setInvoice(invdto);
////            }
////
////            events.add(dto);
////        }
////        return events;
////    }
////}
//
//
//package com.sortmyevent.service.impl;
//
//import com.sortmyevent.dto.*;
//import com.sortmyevent.dto.admin.*;
//import com.sortmyevent.dto.admin.AssignVendorRequest;
//import com.sortmyevent.entity.*;
//import com.sortmyevent.entity.enums.*;
//import com.sortmyevent.repository.*;
//import com.sortmyevent.service.AdminService;
//import com.sortmyevent.service.FileStorageService;
//
//import lombok.RequiredArgsConstructor;
//import org.springframework.core.io.Resource;
//import org.springframework.http.HttpHeaders;
//import org.springframework.http.ResponseEntity;
//import org.springframework.security.core.Authentication;
//import org.springframework.security.core.context.SecurityContextHolder;
//import org.springframework.security.core.userdetails.UsernameNotFoundException;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//import org.springframework.core.io.Resource;
//import org.springframework.http.ResponseEntity;
//import com.sortmyevent.entity.*;
//import com.sortmyevent.dto.*;
//import com.sortmyevent.dto.admin.AssignVendorRequest;
//
//import java.math.BigDecimal;
//import java.time.OffsetDateTime;
//import java.util.ArrayList;
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//@RequiredArgsConstructor
//public class AdminServiceImpl implements AdminService {
//
//  private final InvoiceRepository invoiceRepository;
//  private final EventTypeRepository eventTypeRepository;
//  private final EventBookingRepository eventBookingRepository;
//  private final AssignedServiceRepository assignedServiceRepository;
//  private final UserRepository userRepository;
//  private final PaymentRepository paymentRepository;
//  // Assume you have some file loader for PDFs
// 
//  private final FileStorageService fileStorageService;
//
//  @Override
//  public IdResponse addEventType(AddEventTypeRequest req) {
//    if (eventTypeRepository.existsByNameIgnoreCase(req.getName())) {
//      throw new RuntimeException("Event type already exists");
//    }
//    EventType eventType = EventType.builder()
//      .name(req.getName())
//      .description(req.getDescription())
//      .basePrice(req.getBasePrice())
//      .defaultServices(req.getDefaultServices())
//      .build();
//    EventType saved = eventTypeRepository.save(eventType);
//    return new IdResponse(saved.getId());
//  }
//
//  @Override
//  public List<EventType> getAllEventTypes() {
//    return eventTypeRepository.findAll();
//  }
//
//  @Override
//  public ApiResponse approveEvent(Long eventId) {
//    EventBooking booking = eventBookingRepository.findById(eventId)
//      .orElseThrow(() -> new RuntimeException("Booking not found"));
//    if (booking.getStatus() != BookingStatus.PENDING) {
//      return new ApiResponse(false, "Event is not in a pending state");
//    }
//    booking.setStatus(BookingStatus.APPROVED);
//    booking.setApprovedAt(OffsetDateTime.now());
//    eventBookingRepository.save(booking);
//    return new ApiResponse(true, "Event approved successfully");
//  }
//
//  @Override
//  public ApiResponse assignVendor(AssignVendorRequest req) {
//    EventBooking booking = eventBookingRepository.findById(req.getEventId())
//      .orElseThrow(() -> new RuntimeException("Booking not found"));
//    if (booking.getStatus() != BookingStatus.APPROVED) {
//      return new ApiResponse(false, "Event must be approved before assigning vendors");
//    }
//    User vendor = userRepository.findById(req.getVendorId())
//      .orElseThrow(() -> new RuntimeException("Vendor not found"));
//    if (vendor.getRole() != User.Role.VENDOR) {
//      return new ApiResponse(false, "User is not a vendor");
//    }
//
//    // Create an AssignedService entity per assignment; assuming each request is for a single service
//    AssignedService assignedService = AssignedService.builder()
//      .booking(booking)
//      .vendor(vendor)
//      .serviceName(req.getService()) // You must add this field in AssignVendorRequest if multiple services possible
//      .status(ServiceAssignmentStatus.ASSIGNED)
//      .payoutAmount(BigDecimal.ZERO) // Set as per your logic
//      .build();
//
//    assignedServiceRepository.save(assignedService);
//
//    booking.setStatus(BookingStatus.VENDOR_ASSIGNED);
//    eventBookingRepository.save(booking);
//
//    return new ApiResponse(true, "Vendor assigned successfully");
//  }
//
//  @Override
//  public ApiResponse generateBill(Long eventId) {
//    EventBooking booking = eventBookingRepository.findById(eventId)
//      .orElseThrow(() -> new RuntimeException("Booking not found"));
//    if (booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.VENDOR_ASSIGNED) {
//      return new ApiResponse(false, "Invoice can only be generated for approved or vendor assigned events");
//    }
//
//    if (invoiceRepository.findByBooking(booking).isPresent()) {
//      return new ApiResponse(false, "Invoice already exists for this event");
//    }
//
//    // Calculate total - you can enhance with services costs if needed
//    BigDecimal total = booking.getBudget() != null ? booking.getBudget() : booking.getEventType().getBasePrice();
//
//    Invoice invoice = Invoice.builder()
//      .booking(booking)
//      .total(total)
//      .status(InvoiceStatus.UNPAID)
//      .createdAt(OffsetDateTime.now())
//      .build();
//    invoiceRepository.save(invoice);
//
//    // Optionally generate PDF and update invoice.pdfUrl
//    // String pdfPath = pdfService.generateInvoicePdf(invoice);
//    // invoice.setPdfUrl(pdfPath);
//    // invoiceRepository.save(invoice);
//
//    return new ApiResponse(true, "Invoice generated successfully");
//  }
//
//  @Override
//  @Transactional
//  public ApiResponse payInvoice(Long invoiceId) {
//    Invoice invoice = invoiceRepository.findById(invoiceId)
//      .orElseThrow(() -> new RuntimeException("Invoice not found"));
//    if (invoice.getStatus() == InvoiceStatus.PAID) {
//      return new ApiResponse(false, "Invoice is already paid");
//    }
//
//    invoice.setStatus(InvoiceStatus.PAID);
//    invoice.setPaidAt(OffsetDateTime.now());
//    invoiceRepository.save(invoice);
//
//    EventBooking booking = invoice.getBooking();
//    booking.setStatus(BookingStatus.COMPLETED);
//    eventBookingRepository.save(booking);
//
//    // Optional: Create a payment record
//
//    return new ApiResponse(true, "Payment successful and event marked as completed");
//  }
//
//  @Override
//  public ResponseEntity<Resource> downloadInvoicePdf(Long invoiceId) {
//    Invoice invoice = invoiceRepository.findById(invoiceId)
//      .orElseThrow(() -> new RuntimeException("Invoice not found"));
//    
//    if (invoice.getPdfUrl() == null) {
//      throw new RuntimeException("Invoice PDF not available");
//    }
//    
//    Resource pdf = fileStorageService.loadFileAsResource(invoice.getPdfUrl());
//    
//    return ResponseEntity.ok()
//      .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice_" + invoiceId + ".pdf")
//      .body(pdf);
//  }
//
//  @Override
//  public List<Invoice> getAllInvoices() {
//    return invoiceRepository.findAll();
//  }
//
//  @Override
//  public List<User> getAllVendors() {
//      return userRepository.findByRole(User.Role.VENDOR);
//  }
//
//
////  @Override
////  public ApiResponse payInvoice(Long invoiceId) {
////    // Reuse payInvoice for customers too if needed or separate logic in customer service
////    return payInvoice(invoiceId);
////  }
//
//  // Rest of your existing methods unchanged...
//  
//  @Override
//  public ApiResponse generateInvoiceForEvent(Long eventId, InvoiceRequest req) {
//      EventBooking booking = eventBookingRepository.findById(eventId)
//              .orElseThrow(() -> new RuntimeException("Booking not found"));
//      if (booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.VENDOR_ASSIGNED) {
//          return new ApiResponse(false, "Invoice can only be generated for approved or vendor assigned events");
//      }
//      if (invoiceRepository.findByBooking(booking).isPresent()) {
//          return new ApiResponse(false, "Invoice already exists for this event");
//      }
//
//      // Your invoice total logic can go here (you can enhance as needed)
//      BigDecimal total = booking.getBudget() != null ? booking.getBudget() : booking.getEventType().getBasePrice();
//
//      Invoice invoice = Invoice.builder()
//              .booking(booking)
//              .total(total)
//              .status(InvoiceStatus.UNPAID)
//              .createdAt(OffsetDateTime.now())
//              .build();
//
//      // OPTIONAL: Save/admin note if you want
//      // invoice.setNote(req.getNote());
//
//      invoiceRepository.save(invoice);
//      return new ApiResponse(true, "Invoice generated successfully");
//  }
//
//  @Override
//  public User getAdminProfile() {
//      Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//      String username = auth.getName();
//      return userRepository.findByUsername(username)
//              .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));
//  }
//  @Override
//  public List<EventDetailsDTO> getAllEvents() {
//      List<EventBooking> bookings = eventBookingRepository.findAll();
//
//      List<EventDetailsDTO> events = new ArrayList<>();
//      for (EventBooking booking : bookings) {
//          EventDetailsDTO dto = new EventDetailsDTO();
//          dto.setId(booking.getId());
//          dto.setCustomerFullName(booking.getCustomer().getFullName());
//          dto.setCustomerUsername(booking.getCustomer().getUsername());
//          dto.setCustomerEmail(booking.getCustomer().getEmail());
//          dto.setCustomerPhone(booking.getCustomer().getPhone());
//          dto.setCustomerAddress(booking.getCustomer().getAddress());
//          dto.setEventType(booking.getEventType().getName());
//          dto.setEventDate(booking.getEventDate());
//          dto.setStatus(booking.getStatus().name());
//          dto.setBudget(booking.getBudget());
//          dto.setServicesNeeded(booking.getServicesNeeded());
//
//          // Fetch assigned services for this booking
//          List<AssignedService> assignedServices = assignedServiceRepository.findByBookingId(booking.getId());
//          List<EventDetailsDTO.AssignedVendorDTO> assignedVendors = assignedServices.stream().map(as -> {
//              EventDetailsDTO.AssignedVendorDTO avDto = new EventDetailsDTO.AssignedVendorDTO();
//              avDto.setVendorId(as.getVendor().getId());
//              avDto.setVendorName(as.getVendor().getCompanyName() != null ? as.getVendor().getCompanyName() : as.getVendor().getFullName());
//              avDto.setService(as.getServiceName());
//              return avDto;
//          }).collect(Collectors.toList());
//          dto.setAssignedVendors(assignedVendors);
//
//          // Map invoice if exists
//          invoiceRepository.findByBooking(booking).ifPresent(invoice -> {
//              EventDetailsDTO.InvoiceDTO invDto = new EventDetailsDTO.InvoiceDTO();
//              invDto.setId(invoice.getId());
//              invDto.setStatus(invoice.getStatus().name());
//              invDto.setTotal(invoice.getTotal());
//              invDto.setPdfUrl(invoice.getPdfUrl());
//              dto.setInvoice(invDto);
//          });
//
//          events.add(dto);
//      }
//      return events;
//  }
//  @Override
//  public List<InvoiceDTO> getAllInvoiceDTOs() {
//      List<Invoice> invoices = invoiceRepository.findAll();
//      return invoices.stream().map(invoice -> {
//          InvoiceDTO dto = new InvoiceDTO();
//          dto.setId(invoice.getId());
//          dto.setEventId(invoice.getBooking().getId());
//          dto.setEventType(invoice.getBooking().getEventType().getName());
//          dto.setCustomerName(invoice.getBooking().getCustomer().getFullName());
//          dto.setTotal(invoice.getTotal());
//          dto.setStatus(invoice.getStatus().name());
//          dto.setCreatedAt(invoice.getCreatedAt());
//          dto.setPaidAt(invoice.getPaidAt());
//          dto.setPdfUrl(invoice.getPdfUrl());
//          return dto;
//      }).collect(Collectors.toList());
//  }
//
//  @Override
//  public List<PendingBookingDTO> getPendingCustomerRequests() {
//      List<EventBooking> bookings = eventBookingRepository.findByStatus(BookingStatus.PENDING);
//      return bookings.stream().map(b -> {
//          PendingBookingDTO dto = new PendingBookingDTO();
//          dto.setId(b.getId());
//          dto.setCustomerFullName(b.getCustomer().getFullName());
//          dto.setCustomerUsername(b.getCustomer().getUsername());
//          dto.setCustomerEmail(b.getCustomer().getEmail());
//          dto.setCustomerPhone(b.getCustomer().getPhone());
//          dto.setCustomerAddress(b.getCustomer().getAddress());
//          dto.setEventType(b.getEventType().getName());
//          dto.setEventDate(b.getEventDate());
//          dto.setBudget(b.getBudget());
//          dto.setServicesNeeded(b.getServicesNeeded());
//          return dto;
//      }).collect(Collectors.toList());
//  }
//
//  @Override
//  public ApiResponse payVendor(Long vendorId) {
//      User vendor = userRepository.findById(vendorId)
//              .orElseThrow(() -> new RuntimeException("Vendor not found"));
//      if (vendor.getRole() != User.Role.VENDOR) {
//          return new ApiResponse(false, "User is not a vendor");
//      }
//      List<Payment> payments = paymentRepository.findByTypeAndVendor(PaymentType.VENDOR, vendor);
//
//      boolean anyPendingPaid = false;
//      for (Payment payment : payments) {
//          if (payment.getStatus() == PaymentStatus.PENDING) {
//              payment.setStatus(PaymentStatus.SUCCESS);
//              payment.setUpdatedAt(OffsetDateTime.now());
//              paymentRepository.save(payment);
//              anyPendingPaid = true;
//          }
//      }
//      if (anyPendingPaid) {
//          return new ApiResponse(true, "Vendor payments processed successfully");
//      } else {
//          return new ApiResponse(false, "No pending payments for vendor");
//      }
//  }
//  @Override
//  public ApiResponse rejectEvent(Long eventId) {
//      EventBooking booking = eventBookingRepository.findById(eventId)
//              .orElseThrow(() -> new RuntimeException("Booking not found"));
//      if (booking.getStatus() != BookingStatus.PENDING) {
//          return new ApiResponse(false, "Only pending events can be rejected");
//      }
//      booking.setStatus(BookingStatus.REJECTED);
//      eventBookingRepository.save(booking);
//      return new ApiResponse(true, "Event rejected successfully");
//  }
//  @Override
//  public ApiResponse updateAdminProfile(User updated) {
//      Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//      String username = auth.getName();
//      User existing = userRepository.findByUsername(username)
//              .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));
//
//      existing.setFullName(updated.getFullName());
//      existing.setEmail(updated.getEmail());
//      existing.setPhone(updated.getPhone());
//      existing.setAddress(updated.getAddress());
//
//      userRepository.save(existing);
//      return new ApiResponse(true, "Admin profile updated successfully");
//  }
//
//
//}

package com.sortmyevent.service.impl;

import com.sortmyevent.dto.*;
import com.sortmyevent.dto.admin.*;
import com.sortmyevent.dto.admin.AssignVendorRequest;
import com.sortmyevent.entity.*;
import com.sortmyevent.entity.enums.*;
import com.sortmyevent.repository.*;
import com.sortmyevent.service.AdminService;
import com.sortmyevent.service.FileStorageService;
import com.sortmyevent.service.PdfGenerationService;

import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

  private final InvoiceRepository invoiceRepository;
  private final EventTypeRepository eventTypeRepository;
  private final EventBookingRepository eventBookingRepository;
  private final AssignedServiceRepository assignedServiceRepository;
  private final UserRepository userRepository;
  private final PaymentRepository paymentRepository;
  private final FileStorageService fileStorageService;
  private final PdfGenerationService pdfGenerationService;  // Injected PDF generator

  @Override
  public IdResponse addEventType(AddEventTypeRequest req) {
    if (eventTypeRepository.existsByNameIgnoreCase(req.getName())) {
      throw new RuntimeException("Event type already exists");
    }
    EventType eventType = EventType.builder()
      .name(req.getName())
      .description(req.getDescription())
      .basePrice(req.getBasePrice())
      .defaultServices(req.getDefaultServices())
      .build();
    EventType saved = eventTypeRepository.save(eventType);
    return new IdResponse(saved.getId());
  }

  @Override
  public List<EventType> getAllEventTypes() {
    return eventTypeRepository.findAll();
  }

  @Override
  public ApiResponse approveEvent(Long eventId) {
    EventBooking booking = eventBookingRepository.findById(eventId)
      .orElseThrow(() -> new RuntimeException("Booking not found"));
    if (booking.getStatus() != BookingStatus.PENDING) {
      return new ApiResponse(false, "Event is not in a pending state");
    }
    booking.setStatus(BookingStatus.APPROVED);
    booking.setApprovedAt(OffsetDateTime.now());
    eventBookingRepository.save(booking);
    return new ApiResponse(true, "Event approved successfully");
  }

  @Override
  public ApiResponse assignVendor(AssignVendorRequest req) {
    EventBooking booking = eventBookingRepository.findById(req.getEventId())
      .orElseThrow(() -> new RuntimeException("Booking not found"));
    if (booking.getStatus() != BookingStatus.APPROVED) {
      return new ApiResponse(false, "Event must be approved before assigning vendors");
    }
    User vendor = userRepository.findById(req.getVendorId())
      .orElseThrow(() -> new RuntimeException("Vendor not found"));
    if (vendor.getRole() != User.Role.VENDOR) {
      return new ApiResponse(false, "User is not a vendor");
    }

    AssignedService assignedService = AssignedService.builder()
      .booking(booking)
      .vendor(vendor)
      .serviceName(req.getService())
      .status(ServiceAssignmentStatus.ASSIGNED)
      .payoutAmount(BigDecimal.ZERO)
      .build();

    assignedServiceRepository.save(assignedService);

    booking.setStatus(BookingStatus.VENDOR_ASSIGNED);
    eventBookingRepository.save(booking);

    return new ApiResponse(true, "Vendor assigned successfully");
  }

  @Override
  public ApiResponse generateBill(Long eventId) {
    EventBooking booking = eventBookingRepository.findById(eventId)
      .orElseThrow(() -> new RuntimeException("Booking not found"));
    if (booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.VENDOR_ASSIGNED) {
      return new ApiResponse(false, "Invoice can only be generated for approved or vendor assigned events");
    }

    if (invoiceRepository.findByBooking(booking).isPresent()) {
      return new ApiResponse(false, "Invoice already exists for this event");
    }

    BigDecimal total = booking.getBudget() != null ? booking.getBudget() : booking.getEventType().getBasePrice();

    Invoice invoice = Invoice.builder()
      .booking(booking)
      .total(total)
      .status(InvoiceStatus.UNPAID)
      .createdAt(OffsetDateTime.now())
      .build();

    invoiceRepository.save(invoice);

    // Generate PDF and save pdfUrl after invoice saved
    try {
      String pdfFilename = pdfGenerationService.generateInvoicePdf(invoice);
      invoice.setPdfUrl("invoices/" + pdfFilename);
      invoiceRepository.save(invoice);
    } catch (Exception ex) {
      // Log and continue without failing invoice generation
      ex.printStackTrace();
    }

    return new ApiResponse(true, "Invoice generated successfully");
  }

  @Override
  @Transactional
  public ApiResponse payInvoice(Long invoiceId) {
    Invoice invoice = invoiceRepository.findById(invoiceId)
      .orElseThrow(() -> new RuntimeException("Invoice not found"));
    if (invoice.getStatus() == InvoiceStatus.PAID) {
      return new ApiResponse(false, "Invoice is already paid");
    }

    invoice.setStatus(InvoiceStatus.PAID);
    invoice.setPaidAt(OffsetDateTime.now());
    invoiceRepository.save(invoice);

    // Optional: Generate or regenerate PDF on payment
    try {
      String pdfFilename = pdfGenerationService.generateInvoicePdf(invoice);
      invoice.setPdfUrl("invoices/" + pdfFilename);
      invoiceRepository.save(invoice);
    } catch (Exception ex) {
      ex.printStackTrace();
    }

    EventBooking booking = invoice.getBooking();
    booking.setStatus(BookingStatus.COMPLETED);
    eventBookingRepository.save(booking);

    return new ApiResponse(true, "Payment successful and event marked as completed");
  }

  @Override
  public ResponseEntity<Resource> downloadInvoicePdf(Long invoiceId) {
    Invoice invoice = invoiceRepository.findById(invoiceId)
      .orElseThrow(() -> new RuntimeException("Invoice not found"));
    
    if (invoice.getPdfUrl() == null) {
      throw new RuntimeException("Invoice PDF not available");
    }
    
    Resource pdf = fileStorageService.loadFileAsResource(invoice.getPdfUrl());
    
    return ResponseEntity.ok()
      .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice_" + invoiceId + ".pdf")
      .body(pdf);
  }

  @Override
  public List<Invoice> getAllInvoices() {
    return invoiceRepository.findAll();
  }

  @Override
  public List<User> getAllVendors() {
    return userRepository.findByRole(User.Role.VENDOR);
  }

  @Override
  public ApiResponse generateInvoiceForEvent(Long eventId, InvoiceRequest req) {
    EventBooking booking = eventBookingRepository.findById(eventId)
      .orElseThrow(() -> new RuntimeException("Booking not found"));
    if (booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.VENDOR_ASSIGNED) {
      return new ApiResponse(false, "Invoice can only be generated for approved or vendor assigned events");
    }
    if (invoiceRepository.findByBooking(booking).isPresent()) {
      return new ApiResponse(false, "Invoice already exists for this event");
    }

    BigDecimal total = booking.getBudget() != null ? booking.getBudget() : booking.getEventType().getBasePrice();

    Invoice invoice = Invoice.builder()
            .booking(booking)
            .total(total)
            .status(InvoiceStatus.UNPAID)
            .createdAt(OffsetDateTime.now())
            .build();

    invoiceRepository.save(invoice);

    // Generate PDF and save pdfUrl after invoice saved
    try {
    	  String pdfFilename = pdfGenerationService.generateInvoicePdf(invoice);
    	  if (pdfFilename != null) {
    	    invoice.setPdfUrl("invoices/" + pdfFilename);
    	    invoiceRepository.save(invoice);
    	    System.out.println("PDF generated and saved with filename: " + pdfFilename);
    	  } else {
    	    System.err.println("PDF generation returned null filename, check PdfGenerationService.");
    	  }
    	} catch (Exception ex) {
    	  System.err.println("Exception during PDF generation: " + ex.getMessage());
    	  ex.printStackTrace();
    	}


    return new ApiResponse(true, "Invoice generated successfully");
  }

  @Override
  public User getAdminProfile() {
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    String username = auth.getName();
    return userRepository.findByUsername(username)
      .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));
  }

  @Override
  public List<EventDetailsDTO> getAllEvents() {
    List<EventBooking> bookings = eventBookingRepository.findAll();

    List<EventDetailsDTO> events = new ArrayList<>();
    for (EventBooking booking : bookings) {
      EventDetailsDTO dto = new EventDetailsDTO();
      dto.setId(booking.getId());
      dto.setCustomerFullName(booking.getCustomer().getFullName());
      dto.setCustomerUsername(booking.getCustomer().getUsername());
      dto.setCustomerEmail(booking.getCustomer().getEmail());
      dto.setCustomerPhone(booking.getCustomer().getPhone());
      dto.setCustomerAddress(booking.getCustomer().getAddress());
      dto.setEventType(booking.getEventType().getName());
      dto.setEventDate(booking.getEventDate());
      dto.setStatus(booking.getStatus().name());
      dto.setBudget(booking.getBudget());
      dto.setServicesNeeded(booking.getServicesNeeded());

      List<AssignedService> assignedServices = assignedServiceRepository.findByBookingId(booking.getId());
      List<EventDetailsDTO.AssignedVendorDTO> assignedVendors = assignedServices.stream().map(as -> {
        EventDetailsDTO.AssignedVendorDTO avDto = new EventDetailsDTO.AssignedVendorDTO();
        avDto.setVendorId(as.getVendor().getId());
        avDto.setVendorName(as.getVendor().getCompanyName() != null ? as.getVendor().getCompanyName() : as.getVendor().getFullName());
        avDto.setService(as.getServiceName());
        return avDto;
      }).collect(Collectors.toList());
      dto.setAssignedVendors(assignedVendors);

      invoiceRepository.findByBooking(booking).ifPresent(invoice -> {
        EventDetailsDTO.InvoiceDTO invDto = new EventDetailsDTO.InvoiceDTO();
        invDto.setId(invoice.getId());
        invDto.setStatus(invoice.getStatus().name());
        invDto.setTotal(invoice.getTotal());
        invDto.setPdfUrl(invoice.getPdfUrl());
        dto.setInvoice(invDto);
      });

      events.add(dto);
    }
    return events;
  }

  @Override
  public List<InvoiceDTO> getAllInvoiceDTOs() {
    List<Invoice> invoices = invoiceRepository.findAll();
    return invoices.stream().map(invoice -> {
      InvoiceDTO dto = new InvoiceDTO();
      dto.setId(invoice.getId());
      dto.setEventId(invoice.getBooking().getId());
      dto.setEventType(invoice.getBooking().getEventType().getName());
      dto.setCustomerName(invoice.getBooking().getCustomer().getFullName());
      dto.setTotal(invoice.getTotal());
      dto.setStatus(invoice.getStatus().name());
      dto.setCreatedAt(invoice.getCreatedAt());
      dto.setPaidAt(invoice.getPaidAt());
      dto.setPdfUrl(invoice.getPdfUrl());
      return dto;
    }).collect(Collectors.toList());
  }

  @Override
  public List<PendingBookingDTO> getPendingCustomerRequests() {
    List<EventBooking> bookings = eventBookingRepository.findByStatus(BookingStatus.PENDING);
    return bookings.stream().map(b -> {
      PendingBookingDTO dto = new PendingBookingDTO();
      dto.setId(b.getId());
      dto.setCustomerFullName(b.getCustomer().getFullName());
      dto.setCustomerUsername(b.getCustomer().getUsername());
      dto.setCustomerEmail(b.getCustomer().getEmail());
      dto.setCustomerPhone(b.getCustomer().getPhone());
      dto.setCustomerAddress(b.getCustomer().getAddress());
      dto.setEventType(b.getEventType().getName());
      dto.setEventDate(b.getEventDate());
      dto.setBudget(b.getBudget());
      dto.setServicesNeeded(b.getServicesNeeded());
      return dto;
    }).collect(Collectors.toList());
  }

  @Override
  public ApiResponse payVendor(Long vendorId) {
    User vendor = userRepository.findById(vendorId)
            .orElseThrow(() -> new RuntimeException("Vendor not found"));
    if (vendor.getRole() != User.Role.VENDOR) {
      return new ApiResponse(false, "User is not a vendor");
    }
    List<Payment> payments = paymentRepository.findByTypeAndVendor(PaymentType.VENDOR, vendor);

    boolean anyPendingPaid = false;
    for (Payment payment : payments) {
      if (payment.getStatus() == PaymentStatus.PENDING) {
        payment.setStatus(PaymentStatus.SUCCESS);
        payment.setUpdatedAt(OffsetDateTime.now());
        paymentRepository.save(payment);
        anyPendingPaid = true;
      }
    }
    if (anyPendingPaid) {
      return new ApiResponse(true, "Vendor payments processed successfully");
    } else {
      return new ApiResponse(false, "No pending payments for vendor");
    }
  }

  @Override
  public ApiResponse rejectEvent(Long eventId) {
    EventBooking booking = eventBookingRepository.findById(eventId)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
    if (booking.getStatus() != BookingStatus.PENDING) {
      return new ApiResponse(false, "Only pending events can be rejected");
    }
    booking.setStatus(BookingStatus.REJECTED);
    eventBookingRepository.save(booking);
    return new ApiResponse(true, "Event rejected successfully");
  }

  @Override
  public ApiResponse updateAdminProfile(User updated) {
    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    String username = auth.getName();
    User existing = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("Admin user not found"));

    existing.setFullName(updated.getFullName());
    existing.setEmail(updated.getEmail());
    existing.setPhone(updated.getPhone());
    existing.setAddress(updated.getAddress());

    userRepository.save(existing);
    return new ApiResponse(true, "Admin profile updated successfully");
  }
}

