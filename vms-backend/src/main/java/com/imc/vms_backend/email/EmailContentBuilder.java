package com.imc.vms_backend.email;

public class EmailContentBuilder {

    public static String buildSubject(EmailType type) {
        return switch (type) {
            case VENDOR_APPROVED -> "IMC Vendor Registration Approved";
            case VENDOR_CREDENTIALS_RESET -> "IMC Vendor Login Credentials";
            case VENDOR_REJECTED -> "IMC Vendor Registration Rejected";
            case INVOICE_REJECTED -> "IMC Invoice Rejected – Action Required";
            case INVOICE_APPROVED -> "IMC Invoice Approved – Ready for Payment";
        };
    }

    public static String buildBody(
            EmailType type,
            String vendorName,
            String extraInfo) {

        return switch (type) {

            case VENDOR_APPROVED -> """
                    Dear %s,

                    Your vendor registration with Indore Municipal Corporation
                    has been approved.

                    Login Credentials:
                    Email: %s

                    Temporary Password:
                    %s

                    Please login and change your password after first login.

                    Regards,
                    IMC Vendor Management System
                    (This is an auto-generated email. Do not reply.)
                    """.formatted(vendorName, extraInfo.split("\\|")[0], extraInfo.split("\\|")[1]);

            case VENDOR_CREDENTIALS_RESET -> """
                    Dear %s,

                    Your IMC Vendor Management System login credentials have been updated.

                    Login Email:
                    %s

                    Temporary Password:
                    %s

                    Please login and change your password after first login.

                    Regards,
                    IMC Vendor Management System
                    (This is an auto-generated email. Do not reply.)
                    """.formatted(vendorName, extraInfo.split("\\|")[0], extraInfo.split("\\|")[1]);

            case VENDOR_REJECTED -> """
                    Dear %s,

                    Your vendor registration request has been rejected
                    after verification.

                    You may re-apply with correct information.

                    Regards,
                    IMC Vendor Management System
                    """.formatted(vendorName);

            case INVOICE_REJECTED -> """
                    Dear %s,

                    Your invoice has been rejected.

                    Remarks:
                    %s

                    Please login to the portal and take necessary action.

                    Regards,
                    IMC Vendor Management System
                    """.formatted(vendorName, extraInfo);

            case INVOICE_APPROVED -> """
                    Dear %s,

                    Your invoice has been approved and is ready
                    for payment processing.

                    Regards,
                    IMC Vendor Management System
                    """.formatted(vendorName);
        };
    }
}
