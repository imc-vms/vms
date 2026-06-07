package com.imc.vms_backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class InvoiceReportFilterRequest {

    private String vendorName;     // optional
    private String tenderReference;// optional
    private String status;         // optional

    private LocalDate fromDate;    // optional
    private LocalDate toDate;      // optional
}
