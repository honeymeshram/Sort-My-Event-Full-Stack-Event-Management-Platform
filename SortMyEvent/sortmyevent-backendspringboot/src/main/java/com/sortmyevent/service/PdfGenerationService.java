//package com.sortmyevent.service;
//
//import com.lowagie.text.*;
//import com.lowagie.text.pdf.*;
//import com.sortmyevent.entity.Invoice;
//import com.sortmyevent.entity.EventBooking;
//import com.sortmyevent.entity.User;
//import org.springframework.stereotype.Service;
//
//import java.io.File;
//import java.io.FileOutputStream;
//import java.io.IOException;
//import java.time.format.DateTimeFormatter;
//
//@Service
//public class PdfGenerationService {
//
//    // Relative path for storing PDFs inside current working directory
//    private static final String PDF_DIR = "invoices/";
//
//    public String generateInvoicePdf(Invoice invoice) throws IOException, DocumentException {
//        EventBooking booking = invoice.getBooking();
//        User customer = booking.getCustomer();
//
//        // Ensure invoices directory exists
//        File dir = new File(PDF_DIR);
//        if (!dir.exists()) {
//            boolean created = dir.mkdirs();  // Returns true if directory was actually created
//            System.out.println("PDF directory created: " + created + " at " + dir.getAbsolutePath());
//        }
//
//
//        // Construct filename and full output filepath
//        String filename = "invoice_" + invoice.getId() + ".pdf";
//        String outputFile = PDF_DIR + filename;
//
//        Document document = new Document(PageSize.A4, 50, 50, 50, 50);
//        PdfWriter.getInstance(document, new FileOutputStream(outputFile));
//        document.open();
//
//        // Fonts
//        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20);
//        Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
//        Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 12);
//
//        // Title
//        Paragraph title = new Paragraph("Invoice", titleFont);
//        title.setAlignment(Element.ALIGN_CENTER);
//        document.add(title);
//        document.add(new Paragraph("\n"));
//
//        // Invoice info table
//        PdfPTable invoiceTable = new PdfPTable(2);
//        invoiceTable.setWidthPercentage(100);
//        invoiceTable.setSpacingBefore(10);
//        invoiceTable.setSpacingAfter(10);
//        invoiceTable.setWidths(new float[]{2, 3});
//
//        invoiceTable.addCell(getCell("Invoice ID:", labelFont));
//        invoiceTable.addCell(getCell("#" + invoice.getId(), normalFont));
//
//        String created = invoice.getCreatedAt() != null
//                ? invoice.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
//                : "-";
//        invoiceTable.addCell(getCell("Invoice Date:", labelFont));
//        invoiceTable.addCell(getCell(created, normalFont));
//
//        String paid = invoice.getPaidAt() != null
//                ? invoice.getPaidAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
//                : "Pending";
//        invoiceTable.addCell(getCell("Payment Date:", labelFont));
//        invoiceTable.addCell(getCell(paid, normalFont));
//
//        invoiceTable.addCell(getCell("Status:", labelFont));
//        invoiceTable.addCell(getCell(invoice.getStatus().name(), normalFont));
//
//        document.add(invoiceTable);
//
//        // Customer details section
//        Paragraph custHeader = new Paragraph("Customer Details", labelFont);
//        custHeader.setSpacingBefore(15);
//        custHeader.setSpacingAfter(8);
//        document.add(custHeader);
//
//        PdfPTable custTable = new PdfPTable(2);
//        custTable.setWidthPercentage(100);
//        custTable.setWidths(new float[]{1, 3});
//
//        custTable.addCell(getCell("Name:", labelFont));
//        custTable.addCell(getCell(customer.getFullName(), normalFont));
//
//        custTable.addCell(getCell("Email:", labelFont));
//        custTable.addCell(getCell(customer.getEmail(), normalFont));
//
//        custTable.addCell(getCell("Phone:", labelFont));
//        custTable.addCell(getCell(customer.getPhone(), normalFont));
//
//        custTable.addCell(getCell("Address:", labelFont));
//        custTable.addCell(getCell(customer.getAddress(), normalFont));
//
//        document.add(custTable);
//
//        // Event details section
//        Paragraph eventHeader = new Paragraph("Event Details", labelFont);
//        eventHeader.setSpacingBefore(15);
//        eventHeader.setSpacingAfter(8);
//        document.add(eventHeader);
//
//        PdfPTable eventTable = new PdfPTable(2);
//        eventTable.setWidthPercentage(100);
//        eventTable.setWidths(new float[]{1, 3});
//
//        eventTable.addCell(getCell("Event ID:", labelFont));
//        eventTable.addCell(getCell("#" + booking.getId(), normalFont));
//
//        eventTable.addCell(getCell("Type:", labelFont));
//        eventTable.addCell(getCell(booking.getEventType().getName(), normalFont));
//
//        String eventDate = booking.getEventDate() != null
//                ? booking.getEventDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) : "-";
//        eventTable.addCell(getCell("Date:", labelFont));
//        eventTable.addCell(getCell(eventDate, normalFont));
//
//        eventTable.addCell(getCell("Budget:", labelFont));
//        eventTable.addCell(getCell("₹" + booking.getBudget().toString(), normalFont));
//
//        eventTable.addCell(getCell("Services Needed:", labelFont));
//        eventTable.addCell(getCell(String.join(", ", booking.getServicesNeeded()), normalFont));
//
//        eventTable.addCell(getCell("Location:", labelFont));
//        eventTable.addCell(getCell(booking.getLocation(), normalFont));
//
//        document.add(eventTable);
//
//        // Billing info section
//        Paragraph billHeader = new Paragraph("Billing Information", labelFont);
//        billHeader.setSpacingBefore(15);
//        billHeader.setSpacingAfter(8);
//        document.add(billHeader);
//
//        PdfPTable billTable = new PdfPTable(2);
//        billTable.setWidthPercentage(100);
//        billTable.setWidths(new float[]{1, 3});
//
//        billTable.addCell(getCell("Total Amount:", labelFont));
//        billTable.addCell(getCell("₹" + invoice.getTotal().toString(), normalFont));
//
//        document.add(billTable);
//
//        document.close();
//
//        // Return the filename relative to PDF_DIR directory (to store in invoice.pdfUrl)
//        return filename;
//    }
//
//    private PdfPCell getCell(String text, Font font) {
//        PdfPCell cell = new PdfPCell(new Phrase(text, font));
//        cell.setPadding(5);
//        cell.setBorder(Rectangle.NO_BORDER);
//        return cell;
//    }
//}

package com.sortmyevent.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.User;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.time.format.DateTimeFormatter;

@Service
public class PdfGenerationService {


    // Relative path for storing PDFs inside current working directory
    private static final String PDF_DIR = "invoices/";

    public String generateInvoicePdf(Invoice invoice) {
    	System.out.println("Java working directory: " + new File(".").getAbsolutePath());

    	System.out.println("generateInvoicePdf called for invoice id: " + invoice.getId());
        EventBooking booking = invoice.getBooking();
        User customer = booking.getCustomer();

        // Debug: show working directory
        System.out.println("Java working directory: " + new File(".").getAbsolutePath());

        // Ensure invoices directory exists
        File dir = new File(PDF_DIR);
        if (!dir.exists()) {
            boolean created = dir.mkdirs();  // Returns true if directory was actually created
            System.out.println("PDF directory creation attempted, result=" + created + " at " + dir.getAbsolutePath());
        }
        else {
            System.out.println("PDF directory already exists at " + dir.getAbsolutePath());
        }

        String filename = "invoice_" + invoice.getId() + ".pdf";
        String outputFile = PDF_DIR + filename;

        try {
            Document document = new Document(PageSize.A4, 50, 50, 50, 50);
            PdfWriter.getInstance(document, new FileOutputStream(outputFile));
            document.open();

            // Fonts
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20);
            Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 12);

            // Title
            Paragraph title = new Paragraph("Invoice", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph("\n"));

            // Invoice info table
            PdfPTable invoiceTable = new PdfPTable(2);
            invoiceTable.setWidthPercentage(100);
            invoiceTable.setSpacingBefore(10);
            invoiceTable.setSpacingAfter(10);
            invoiceTable.setWidths(new float[]{2, 3});

            invoiceTable.addCell(getCell("Invoice ID:", labelFont));
            invoiceTable.addCell(getCell("#" + invoice.getId(), normalFont));

            String created = invoice.getCreatedAt() != null
                    ? invoice.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
                    : "-";
            invoiceTable.addCell(getCell("Invoice Date:", labelFont));
            invoiceTable.addCell(getCell(created, normalFont));

            String paid = invoice.getPaidAt() != null
                    ? invoice.getPaidAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
                    : "Pending";
            invoiceTable.addCell(getCell("Payment Date:", labelFont));
            invoiceTable.addCell(getCell(paid, normalFont));

            invoiceTable.addCell(getCell("Status:", labelFont));
            invoiceTable.addCell(getCell(invoice.getStatus().name(), normalFont));

            document.add(invoiceTable);

            // Customer details section
            Paragraph custHeader = new Paragraph("Customer Details", labelFont);
            custHeader.setSpacingBefore(15);
            custHeader.setSpacingAfter(8);
            document.add(custHeader);

            PdfPTable custTable = new PdfPTable(2);
            custTable.setWidthPercentage(100);
            custTable.setWidths(new float[]{1, 3});

            custTable.addCell(getCell("Name:", labelFont));
            custTable.addCell(getCell(customer.getFullName(), normalFont));

            custTable.addCell(getCell("Email:", labelFont));
            custTable.addCell(getCell(customer.getEmail(), normalFont));

            custTable.addCell(getCell("Phone:", labelFont));
            custTable.addCell(getCell(customer.getPhone(), normalFont));

            custTable.addCell(getCell("Address:", labelFont));
            custTable.addCell(getCell(customer.getAddress(), normalFont));

            document.add(custTable);

            // Event details section
            Paragraph eventHeader = new Paragraph("Event Details", labelFont);
            eventHeader.setSpacingBefore(15);
            eventHeader.setSpacingAfter(8);
            document.add(eventHeader);

            PdfPTable eventTable = new PdfPTable(2);
            eventTable.setWidthPercentage(100);
            eventTable.setWidths(new float[]{1, 3});

            eventTable.addCell(getCell("Event ID:", labelFont));
            eventTable.addCell(getCell("#" + booking.getId(), normalFont));

            eventTable.addCell(getCell("Type:", labelFont));
            eventTable.addCell(getCell(booking.getEventType().getName(), normalFont));

            String eventDate = booking.getEventDate() != null
                    ? booking.getEventDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) : "-";
            eventTable.addCell(getCell("Date:", labelFont));
            eventTable.addCell(getCell(eventDate, normalFont));

            eventTable.addCell(getCell("Budget:", labelFont));
            eventTable.addCell(getCell("₹" + booking.getBudget().toString(), normalFont));

            eventTable.addCell(getCell("Services Needed:", labelFont));
            eventTable.addCell(getCell(String.join(", ", booking.getServicesNeeded()), normalFont));

            eventTable.addCell(getCell("Location:", labelFont));
            eventTable.addCell(getCell(booking.getLocation(), normalFont));

            document.add(eventTable);

            // Billing info section
            Paragraph billHeader = new Paragraph("Billing Information", labelFont);
            billHeader.setSpacingBefore(15);
            billHeader.setSpacingAfter(8);
            document.add(billHeader);

            PdfPTable billTable = new PdfPTable(2);
            billTable.setWidthPercentage(100);
            billTable.setWidths(new float[]{1, 3});

            billTable.addCell(getCell("Total Amount:", labelFont));
            billTable.addCell(getCell("₹" + invoice.getTotal().toString(), normalFont));

            document.add(billTable);

            document.close();

            System.out.println("PDF successfully created at: " + outputFile);
            // Return the filename relative to PDF_DIR directory (to store in invoice.pdfUrl)
            return filename;
        } catch (Exception ex) {
            System.out.println("Error during PDF generation: " + ex.getMessage());
            ex.printStackTrace();
            return null; // Signal error so you can debug/handle in service
        }
    }

    private PdfPCell getCell(String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(5);
        cell.setBorder(Rectangle.NO_BORDER);
        return cell;
    }
}

