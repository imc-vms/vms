package com.imc.vms_backend.dto;

import lombok.Data;

@Data
public class VendorRejectionRequest {
    // Optional for now; UI can provide it.
    private String reason;
}
