package com.imc.vms_backend.services;

import com.imc.vms_backend.dto.PendingVendorResponse;
import com.imc.vms_backend.dto.CreatorVendorDetailResponse;
import com.imc.vms_backend.dto.VendorDirectoryRow;
import com.imc.vms_backend.email.EmailService;
import com.imc.vms_backend.email.EmailType;
import com.imc.vms_backend.entity.User;
import com.imc.vms_backend.entity.Vendor;
import com.imc.vms_backend.exception.ApiException;
import com.imc.vms_backend.repository.UserRepository;
import com.imc.vms_backend.repository.VendorRepository;
import com.imc.vms_backend.util.PasswordGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CreatorService {

    private final VendorRepository vendorRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    // 1️⃣ Get all pending vendors
    public List<PendingVendorResponse> getPendingVendors() {
        return vendorRepository.findByStatus(Vendor.VendorStatus.PENDING).stream()
                .map(v -> new PendingVendorResponse(
                        v.getId(),
                        v.getUser().getEmail(),
                        v.getFirmType(),
                        v.getFirmName(),
                        v.getPanNumber(),
                        v.getGstinNumber(),
                        v.getAuthorizedPersonMobile(),
                        v.getAddressLine(),
                        v.getCity(),
                        v.getDistrict(),
                        v.getState(),
                        v.getPincode(),
                        v.getBankIfsc(),
                        v.getBankAccountNumber(),
                        v.getStatus(),
                        v.getRejectionReason(),
                        v.getCreatedAt(),
                        v.getApprovedAt()))
                .collect(Collectors.toList());
    }

        public CreatorVendorDetailResponse getVendorDetails(Long vendorId) {
        Vendor vendor = vendorRepository.findById(vendorId)
            .orElseThrow(() -> new ApiException("Vendor not found"));

        User user = vendor.getUser();

        return CreatorVendorDetailResponse.builder()
            .id(vendor.getId())
            .firmType(vendor.getFirmType())
            .firmName(vendor.getFirmName())
            .registrationNumber(vendor.getRegistrationNumber())
            .registrationDate(vendor.getRegistrationDate())
            .msmeNumber(vendor.getMsmeNumber())
            .panNumber(vendor.getPanNumber())
            .gstinNumber(vendor.getGstinNumber())
            .addressLine(vendor.getAddressLine())
            .city(vendor.getCity())
            .district(vendor.getDistrict())
            .state(vendor.getState())
            .pincode(vendor.getPincode())
            .authorizedPersonName(vendor.getAuthorizedPersonName())
            .authorizedPersonDob(vendor.getAuthorizedPersonDob())
            .authorizedPersonDesignation(vendor.getAuthorizedPersonDesignation())
            .authorizedPersonMobile(vendor.getAuthorizedPersonMobile())
            .authorizedPersonAadhaar(vendor.getAuthorizedPersonAadhaar())
            .bankIfsc(vendor.getBankIfsc())
            .bankAccountNumber(vendor.getBankAccountNumber())
            .status(vendor.getStatus())
            .rejectionReason(vendor.getRejectionReason())
            .createdAt(vendor.getCreatedAt())
            .approvedAt(vendor.getApprovedAt())
            .updatedAt(vendor.getUpdatedAt())
            .email(user == null ? null : user.getEmail())
            .hasLogo(vendor.getLogoPath() != null && !vendor.getLogoPath().isBlank())
            .build();
        }

    // 1b️⃣ Vendor directory (all vendors)
    public List<VendorDirectoryRow> getVendorDirectory() {
        return vendorRepository.findAll().stream()
                .map(v -> new VendorDirectoryRow(
                        v.getId(),
                        v.getFirmName(),
                        v.getFirmType(),
                        v.getUser() != null ? v.getUser().getEmail() : null,
                        v.getStatus(),
                        v.getCreatedAt(),
                        v.getLogoPath() != null && !v.getLogoPath().trim().isEmpty()))
                .collect(Collectors.toList());
    }

    public Resource getVendorLogo(Long vendorId) {
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        String logoPath = vendor.getLogoPath();
        if (logoPath == null || logoPath.trim().isEmpty()) {
            throw new ApiException("Vendor logo not found");
        }

        java.io.File file = new java.io.File(logoPath);
        if (!file.exists() || !file.isFile()) {
            throw new ApiException("Vendor logo not found");
        }

        return new FileSystemResource(file);
    }

    public String getVendorLogoContentType(Long vendorId) {
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        String contentType = vendor.getLogoContentType();
        if (contentType != null && !contentType.trim().isEmpty()) {
            return contentType;
        }

        String logoPath = vendor.getLogoPath();
        if (logoPath == null || logoPath.trim().isEmpty()) {
            return null;
        }

        try {
            return java.nio.file.Files.probeContentType(java.nio.file.Paths.get(logoPath));
        } catch (Exception e) {
            return null;
        }
    }

    // 1c️⃣ Update vendor status (ACTIVE/BLOCKED)
    public void updateVendorStatus(Long vendorId, Vendor.VendorStatus newStatus) {
        if (newStatus == null) {
            throw new ApiException("Status is required");
        }
        if (newStatus != Vendor.VendorStatus.ACTIVE && newStatus != Vendor.VendorStatus.BLOCKED) {
            throw new ApiException("Only ACTIVE or BLOCKED are allowed");
        }

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        if (vendor.getStatus() == Vendor.VendorStatus.PENDING) {
            throw new ApiException("Cannot change status while vendor is pending approval");
        }

        User user = vendor.getUser();
        if (user == null) {
            throw new ApiException("Vendor user not found");
        }

        vendor.setStatus(newStatus);
        if (newStatus == Vendor.VendorStatus.BLOCKED) {
            user.setStatus(User.UserStatus.DISABLED);
        } else {
            user.setStatus(User.UserStatus.ACTIVE);
        }

        userRepository.save(user);
        vendorRepository.save(vendor);
    }

    // 2️⃣ Approve Vendor
    public void approveVendor(Long vendorId) {

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        if (vendor.getStatus() != Vendor.VendorStatus.PENDING) {
            throw new ApiException("Vendor is not in pending state");
        }

        User user = vendor.getUser();

        // Generate password
        String rawPassword = PasswordGenerator.generatePassword(12);

        // Hash password
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        user.setStatus(User.UserStatus.ACTIVE);

        vendor.setStatus(Vendor.VendorStatus.ACTIVE);
        vendor.setApprovedAt(LocalDateTime.now());
        vendor.setRejectionReason(null);

        userRepository.save(user);
        vendorRepository.save(vendor);

        // Email failure must not break flow; EmailService already swallows exceptions.
        emailService.sendEmail(
                user.getEmail(),
                EmailType.VENDOR_APPROVED,
                vendor.getFirmName(),
                user.getEmail() + "|" + rawPassword);
    }

    // Reset vendor password and resend credentials email (for already-approved
    // vendors)
    public void resetVendorCredentials(Long vendorId) {

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        if (vendor.getStatus() == Vendor.VendorStatus.PENDING) {
            throw new ApiException("Vendor is pending approval; approve vendor to send credentials");
        }
        if (vendor.getStatus() == Vendor.VendorStatus.REJECTED) {
            throw new ApiException("Vendor is rejected; cannot send login credentials");
        }

        User user = vendor.getUser();
        if (user == null) {
            throw new ApiException("Vendor user not found");
        }
        if (user.getEmail() == null || user.getEmail().isBlank()) {
            throw new ApiException("Vendor email not found");
        }

        String rawPassword = PasswordGenerator.generatePassword(12);
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        userRepository.save(user);

        emailService.sendEmail(
                user.getEmail(),
                EmailType.VENDOR_CREDENTIALS_RESET,
                vendor.getFirmName(),
                user.getEmail() + "|" + rawPassword);
    }

    // 3️⃣ Reject Vendor
    public void rejectVendor(Long vendorId, String reason) {

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ApiException("Vendor not found"));

        if (vendor.getStatus() != Vendor.VendorStatus.PENDING) {
            throw new ApiException("Vendor is not in pending state");
        }

        vendor.setStatus(Vendor.VendorStatus.REJECTED);
        vendor.setRejectionReason((reason == null || reason.trim().isEmpty()) ? null : reason.trim());
        User user = vendor.getUser();
        user.setStatus(User.UserStatus.DISABLED);
        userRepository.save(user);
        vendorRepository.save(vendor);

        emailService.sendEmail(
                vendor.getUser().getEmail(),
                EmailType.VENDOR_REJECTED,
                vendor.getFirmName(),
                null);
    }
}
