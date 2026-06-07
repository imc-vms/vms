package com.imc.vms_backend.controller;

import com.imc.vms_backend.email.EmailService;
import com.imc.vms_backend.email.EmailType;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class EmailTestController {

    private final EmailService emailService;

    @GetMapping("/email")
    public String testEmail() {

        emailService.sendEmail(
                "joyenooru@gmail.com",
                EmailType.VENDOR_APPROVED,
                "Test Vendor",
                "test@email.com|Test@123"
        );

        return "Email trigger called";
    }
}
