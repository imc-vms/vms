package com.imc.vms_backend.repository;

import com.imc.vms_backend.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    // Creator ke liye
    List<Invoice> findByStatus(Invoice.InvoiceStatus status);

    // Vendor ke liye (future use)
    List<Invoice> findByVendorId(Long vendorId);

    // Tender invoices
    List<Invoice> findByTenderReferenceNumber(String tenderReferenceNumber);

    // Duplicate invoice protection (extra safety)
    boolean existsByVendorIdAndVendorInvoiceNumber(Long vendorId, String vendorInvoiceNumber);

    long countByVendorIdAndStatusIn(Long vendorId,
                                    java.util.List<Invoice.InvoiceStatus> statuses);

    long countByVendorIdAndStatus(Long vendorId, Invoice.InvoiceStatus status);

    long countByStatus(Invoice.InvoiceStatus status);

}
