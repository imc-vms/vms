package com.imc.vms_backend.dto;

import lombok.Data;

@Data
public class InvoiceActionRequest {

    // Reject ke time mandatory, approve me optional
    private String remarks;
}
