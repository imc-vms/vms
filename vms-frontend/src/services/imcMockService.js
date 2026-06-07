// Mock Service to simulate strict backend responses

const vendorTickets = [
    { id: "TKT-2025-001", subject: "Invoice #INV-009 Rejection Clarification", status: "OPEN", date: "2026-02-04", relatedInvoice: "INV-2025-009" },
    { id: "TKT-2025-002", subject: "Update Bank Details", status: "RESOLVED", date: "2026-01-20", relatedInvoice: "-" },
    { id: "TKT-2025-003", subject: "Payment delay for Nov 2025", status: "CLOSED", date: "2026-01-15", relatedInvoice: "INV-2024-888" }
];

const vendorInvoices = [
    { id: "INV-2025-009", status: "RETURNED", amount: 123000, reason: "GST Number Incorrect on PDF" },
    { id: "INV-2025-014", status: "RETURNED", amount: 45000, reason: "Missing Bank Mandate" },
    { id: "INV-2025-015", status: "RETURNED", amount: 67000, reason: "Signature mismatch" }
];

const vendorRequests = [
    {
        id: "VEND-REG-001",
        firmName: "Aditya Constructions",
        type: "Partnership",
        email: "contact@adityaconst.com",
        phone: "+91 98765 43210",
        address: "Plot 45, Industrial Area, Pithampur, Indore, MP - 454775",
        pan: "ABCDE1234F",
        gst: "23AAAAA0000A1Z5",
        bank: { name: "HDFC Bank", account: "50100012345678", ifsc: "HDFC0001234" },
        documents: { pan: true, gst: true, cheque: true },
        submittedAt: "2026-02-04T11:00:00"
    },
    {
        id: "VEND-REG-002",
        firmName: "Global Tech Solutions",
        type: "Private Limited",
        email: "info@globaltech.in",
        phone: "+91 91234 56789",
        address: "101, Crystal IT Park, Ring Road, Indore, MP - 452001",
        pan: "PQRST5678G",
        gst: "23BBBBB1111B1Z6",
        bank: { name: "ICICI Bank", account: "100101234567", ifsc: "ICIC0001001" },
        documents: { pan: true, gst: true, cheque: true },
        submittedAt: "2026-02-05T09:30:00"
    }
];

const activeVendors = [
    { id: "VEND-001", firmName: "Simplex Infrastructure", email: "admin@simplex.com", status: "ACTIVE", type: "Public Ltd.", joined: "2024-05-12" },
    { id: "VEND-002", firmName: "L&T Construction", email: "contact@lnt.com", status: "ACTIVE", type: "Public Ltd.", joined: "2024-06-20" },
    { id: "VEND-003", firmName: "Tata Projects", email: "projects@tata.com", status: "ACTIVE", type: "Public Ltd.", joined: "2024-07-01" },
    { id: "VEND-004", firmName: "NCC Ltd.", email: "info@ncc.in", status: "SUSPENDED", type: "Public Ltd.", joined: "2024-08-15" }
];

const recentActivity = [
    { id: 1, text: "Vendor registration received from 'Aditya Constructions'", time: "10 mins ago", type: "info" },
    { id: 2, text: "Invoice #INV-2025-009 returned to creator by Verifier", time: "1 hour ago", type: "alert" },
    { id: 3, text: "Payment processed for Invoice #INV-2024-888", time: "2 hours ago", type: "success" },
    { id: 4, text: "New Helpdesk ticket #TKT-009 opened by L&T Construction", time: "3 hours ago", type: "warning" }
];

const mockNotifications = [
    { id: 1, title: 'Invoice #INV-009 Returned', message: 'GST Number Incorrect on PDF. Please fix.', time: '2 hrs ago', type: 'alert' },
    { id: 2, title: 'Profile Verified', message: 'Your business profile has been verified.', time: '1 day ago', type: 'success' },
    { id: 3, title: 'Payment Received', message: 'Payment for INV-2024-888 processed.', time: '2 days ago', type: 'info' }
];

const mockVendorInvoices = [
    { id: 'INV-009', tenderRef: 'TND-2025-001', amount: 450000, status: 'REJECTED', date: '2026-01-28', submittedBy: 'VEND-001' },
    { id: 'INV-012', tenderRef: 'TND-2025-003', amount: 125000, status: 'PENDING', date: '2026-01-30', submittedBy: 'VEND-001' },
    { id: 'INV-004', tenderRef: 'TND-2025-002', amount: 890000, status: 'APPROVED', date: '2026-01-15', submittedBy: 'VEND-001' },
    { id: 'INV-015', tenderRef: 'TND-2025-001', amount: 23000, status: 'PENDING', date: '2026-02-01', submittedBy: 'VEND-001' },
    { id: 'INV-016', tenderRef: 'TND-2025-004', amount: 56000, status: 'PAID', date: '2025-12-20', submittedBy: 'VEND-001' },
    { id: 'INV-017', tenderRef: 'TND-2025-003', amount: 12000, status: 'DRAFT', date: '2026-02-04', submittedBy: 'VEND-001' }
];



// Mock Data Store
let invoices = [
    {
        invoiceId: "INV-2025-009",
        currentStage: "REJECTED",
        vendorName: "Simplex Infrastructure",
        invoiceNumber: "INV-2025-009",
        tenderReference: "TND-2025-001",
        baseAmount: 381356,
        gstAmount: 68644,
        totalAmount: 450000,
        submittedAt: "2026-01-28T10:00:00",
        auditTrail: [
            {
                stage: "VENDOR_SUBMITTED",
                actor: "Vendor",
                actorName: "Simplex Infra",
                timestamp: "2026-01-28T10:00:00",
                remarks: null
            },
            {
                stage: "CREATOR_PENDING",
                action: "REJECTED",
                actorRole: "CREATOR",
                actorName: "Rahul Verma",
                timestamp: "2026-01-29T11:30:00",
                remarks: "GST Number Incorrect on PDF"
            }
        ]
    },
    {
        invoiceId: "INV-2025-001",
        currentStage: "CREATOR_PENDING",
        vendorName: "Simplex Infrastructure Ltd.",
        invoiceNumber: "INV-2025-001",
        tenderReference: "TND-2025-001",
        baseAmount: 381356,
        gstAmount: 68644,
        totalAmount: 450000,
        submittedAt: "2026-01-30T10:00:00",
        auditTrail: [
            {
                stage: "VENDOR_SUBMITTED",
                actor: "Vendor",
                actorName: "Simplex Infra",
                timestamp: "2026-01-30T10:00:00",
                remarks: null
            }
        ]
    },
    {
        invoiceId: "INV-2025-002",
        currentStage: "CREATOR_PENDING",
        vendorName: "L&T Construction",
        invoiceNumber: "INV-2025-002",
        tenderReference: "TND-2025-002",
        baseAmount: 1016949,
        gstAmount: 183051,
        totalAmount: 1200000,
        submittedAt: "2026-01-29T14:30:00",
        auditTrail: [
            {
                stage: "VENDOR_SUBMITTED",
                actor: "Vendor",
                actorName: "L&T Construction",
                timestamp: "2026-01-29T14:30:00",
                remarks: null
            }
        ]
    },
    {
        invoiceId: "INV-2025-003",
        currentStage: "VERIFIER_PENDING",
        vendorName: "Tata Projects",
        invoiceNumber: "INV-2025-003",
        tenderReference: "TND-2025-005",
        baseAmount: 847457,
        gstAmount: 152543,
        totalAmount: 1000000,
        submittedAt: "2026-01-28T09:15:00",
        auditTrail: [
            {
                stage: "VENDOR_SUBMITTED",
                actor: "Vendor",
                actorName: "Tata Projects",
                timestamp: "2026-01-28T09:15:00",
                remarks: null
            },
            {
                stage: "CREATOR_PENDING",
                action: "FORWARDED",
                actorRole: "CREATOR",
                actorName: "Rahul Verma",
                timestamp: "2026-01-29T11:00:00",
                remarks: "Documents verified, forwarding for technical check."
            }
        ]
    },
    {
        invoiceId: "INV-2025-004",
        currentStage: "APPROVER_PENDING",
        vendorName: "NCC Ltd.",
        invoiceNumber: "INV-2025-004",
        tenderReference: "TND-2025-008",
        baseAmount: 1694915,
        gstAmount: 305085,
        totalAmount: 2000000,
        submittedAt: "2026-01-25T14:00:00",
        auditTrail: [
            {
                stage: "VENDOR_SUBMITTED",
                actor: "Vendor",
                actorName: "NCC Ltd.",
                timestamp: "2026-01-25T14:00:00",
                remarks: null
            },
            {
                stage: "CREATOR_PENDING",
                action: "FORWARDED",
                actorRole: "CREATOR",
                actorName: "Rahul Verma",
                timestamp: "2026-01-26T10:00:00",
                remarks: "Basic scrutiny done."
            },
            {
                stage: "VERIFIER_PENDING",
                action: "FORWARDED",
                actorRole: "VERIFIER",
                actorName: "Amit Sharma",
                timestamp: "2026-01-27T15:30:00",
                remarks: "Technical verification complete. Amounts match."
            }
        ]
    }
];

const imcService = {
    // --- VENDOR APIs ---
    getVendorDashboardStats: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return {
            totalSubmitted: 15,
            pendingCount: 8,
            rejectedCount: 2,
            paidCount: 5,
            pipeline: {
                submitted: 1500000,
                scrutiny: 850000,
                verified: 450000,
                approved: 200000,
                paid: 1200000
            },
            urgentActions: [
                { id: "INV-2025-009", reason: "GST Number Incorrect on PDF", amount: 123000, date: "2026-02-01" },
                { id: "INV-2025-014", reason: "Missing Bank Mandate", amount: 45000, date: "2026-02-03" },
                { id: "INV-2025-015", reason: "Signature mismatch", amount: 67000, date: "2026-02-03" }
            ]
        };
    },

    getVendorTickets: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return vendorTickets;
    },

    // --- CREATOR APIs ---
    getCreatorDashboardSummary: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return {
            pendingScrutinyCount: invoices.filter(inv => inv.currentStage === 'CREATOR_PENDING').length,
            forwardedToday: 3,
            rejectedByMe: 1,
            pendingVendorApprovals: vendorRequests.length // KPI for Vendor Requests
        };
    },

    getPendingVendors: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return vendorRequests;
    },

    approveVendor: async (vendorIds) => {
        await new Promise(resolve => setTimeout(resolve, 50));
        // In a real app, this would trigger email sending
        return { success: true, message: `Approved ${vendorIds.length} vendors. Passwords sent via email.` };
    },

    rejectVendor: async (vendorId, reason) => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return { success: true, message: "Vendor rejected." };
    },

    getActiveVendors: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return activeVendors;
    },

    toggleVendorStatus: async (vendorId, currentStatus) => {
        await new Promise(resolve => setTimeout(resolve, 50));
        const newStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        return { success: true, newStatus };
    },

    getRecentActivity: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return recentActivity;
    },

    // --- Vendor Methods ---

    getVendorInvoices: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        // Return all invoices for the demo vendor (Simplex) or all for now
        return invoices.map(inv => ({
            id: inv.invoiceId,
            tenderRef: inv.tenderReference,
            amount: inv.totalAmount,
            status: inv.currentStage === 'READY_FOR_PAYMENT' ? 'APPROVED' : (inv.currentStage === 'REJECTED' ? 'REJECTED' : 'PENDING'),
            date: inv.submittedAt.split('T')[0],
            submittedBy: 'VEND-001'
        }));
    },

    getNotifications: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return mockNotifications;
    },

    getCreatorInvoices: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return invoices
            .filter(inv => inv.currentStage === 'CREATOR_PENDING')
            .map(inv => ({
                invoiceId: inv.invoiceId,
                vendorName: inv.vendorName,
                invoiceNumber: inv.invoiceNumber,
                totalAmount: inv.totalAmount,
                currentStage: inv.currentStage,
                submittedAt: inv.submittedAt.split('T')[0],
                allowedActions: ["PROCESS"]
            }));
    },

    // --- VERIFIER APIs ---
    getVerifierDashboardSummary: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return {
            pendingVerificationCount: invoices.filter(inv => inv.currentStage === 'VERIFIER_PENDING').length,
            verifiedToday: 5,
            returnedForCorrection: 2,
            forwardedToApprover: 4
        };
    },

    getVerifierInvoices: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return invoices
            .filter(inv => inv.currentStage === 'VERIFIER_PENDING')
            .map(inv => ({
                invoiceId: inv.invoiceId,
                vendorName: inv.vendorName,
                invoiceNumber: inv.invoiceNumber,
                totalAmount: inv.totalAmount,
                currentStage: inv.currentStage,
                submittedAt: inv.submittedAt.split('T')[0],
                tenderReference: inv.tenderReference,
                allowedActions: ["VERIFY"]
            }));
    },

    // --- FILTERED LISTS API ---
    getInvoicesByStage: async (filterType) => {
        await new Promise(resolve => setTimeout(resolve, 50));

        // This is a helper for robust demo navigation
        let filteredInvoices = [];
        let stageLabel = "";

        if (filterType === 'RETURNED') {
            // "Returned" usually means it was sent back to Creator (CREATOR_PENDING) with a rejection/return action
            // Or if Verifier sees it, maybe it's something THEY need to fix? No, usually returned to Creator.
            // Let's filter by audit trail containing "RETURNED" action?
            // For simplicity in this mock, we'll return invoices in CREATOR_PENDING that have >1 audit entries (implying return).
            filteredInvoices = invoices.filter(inv =>
                inv.currentStage === 'CREATOR_PENDING' && inv.auditTrail.length > 1
            );
            stageLabel = "RETURNED FOR CORRECTION";
        } else if (filterType === 'APPROVED') {
            // Fully approved
            filteredInvoices = invoices.filter(inv => inv.currentStage === 'READY_FOR_PAYMENT');
            stageLabel = "READY FOR PAYMENT";
        } else if (filterType === 'REJECTED') {
            // Dead rejected
            filteredInvoices = invoices.filter(inv => inv.currentStage === 'REJECTED');
            stageLabel = "REJECTED";
        }

        return filteredInvoices.map(inv => ({
            invoiceId: inv.invoiceId,
            vendorName: inv.vendorName,
            invoiceNumber: inv.invoiceNumber,
            totalAmount: inv.totalAmount,
            currentStage: stageLabel || inv.currentStage,
            submittedAt: inv.submittedAt.split('T')[0],
            tenderReference: inv.tenderReference,
            allowedActions: ["VIEW_ONLY"] // History/Status lists are usually read-only
        }));
    },

    // --- APPROVER APIs ---
    getApproverDashboardSummary: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return {
            pendingApprovalCount: invoices.filter(inv => inv.currentStage === 'APPROVER_PENDING').length,
            approvedToday: 2,
            rejectedToday: 0,
            readyForPaymentTotal: 15
        };
    },

    getApproverInvoices: async () => {
        await new Promise(resolve => setTimeout(resolve, 50));
        return invoices
            .filter(inv => inv.currentStage === 'APPROVER_PENDING')
            .map(inv => ({
                invoiceId: inv.invoiceId,
                vendorName: inv.vendorName,
                invoiceNumber: inv.invoiceNumber,
                totalAmount: inv.totalAmount,
                currentStage: inv.currentStage,
                verifiedOn: "2026-01-27", // Simulated field
                tenderReference: inv.tenderReference,
                allowedActions: ["DECIDE"]
            }));
    },

    // --- SHARED DETAIL API ---
    getInvoiceDetail: async (invoiceId) => {
        await new Promise(resolve => setTimeout(resolve, 50));

        const invoice = invoices.find(inv => inv.invoiceId === invoiceId);
        if (!invoice) throw new Error("Invoice not found");

        // Logic to determine allowed actions based on stage
        let allowedActions = [];
        let role = "UNKNOWN";

        if (invoice.currentStage === 'CREATOR_PENDING') {
            role = "CREATOR";
            allowedActions = ["FORWARD_TO_VERIFIER", "REJECT_INVOICE"];
        } else if (invoice.currentStage === 'VERIFIER_PENDING') {
            role = "VERIFIER";
            allowedActions = ["FORWARD_TO_APPROVER", "RETURN_TO_CREATOR"];
        } else if (invoice.currentStage === 'APPROVER_PENDING') {
            role = "APPROVER";
            allowedActions = ["MARK_READY_FOR_PAYMENT", "REJECT_INVOICE"];
        }

        return {
            invoiceId: invoice.invoiceId,
            currentStage: invoice.currentStage,
            role: role,
            allowedActions: allowedActions,
            invoiceSummary: {
                vendorName: invoice.vendorName,
                invoiceNumber: invoice.invoiceNumber,
                tenderReference: invoice.tenderReference,
                baseAmount: invoice.baseAmount,
                gstAmount: invoice.gstAmount,
                totalAmount: invoice.totalAmount,
                submittedAt: invoice.submittedAt
            },
            documents: [
                { type: "INVOICE_PDF", url: "#" }
            ],
            auditTrail: invoice.auditTrail
        };
    },

    // --- ACTION PROCESSING ---
    processInvoice: async (invoiceId, action, remarks, actorName = "Current User") => {
        await new Promise(resolve => setTimeout(resolve, 50));

        const invoiceIndex = invoices.findIndex(inv => inv.invoiceId === invoiceId);
        if (invoiceIndex === -1) throw new Error("Invoice not found");

        const invoice = invoices[invoiceIndex];
        const timestamp = new Date().toISOString();

        // Creator Actions
        if (action === 'FORWARD_TO_VERIFIER') {
            invoice.currentStage = 'VERIFIER_PENDING';
            invoice.auditTrail.push({ stage: "CREATOR_PENDING", action: "FORWARDED", actorRole: "CREATOR", actorName, timestamp, remarks: remarks || "Forwarded for verification." });
        } else if (action === 'REJECT_INVOICE') {
            // Rejection is common, but context matters
            const stage = invoice.currentStage;
            if (!remarks) throw new Error("Remarks are mandatory for rejection");
            invoice.currentStage = 'REJECTED';
            invoice.auditTrail.push({ stage: stage, action: "REJECTED", actorRole: "UNKNOWN", actorName, timestamp, remarks });
        }

        // Verifier Actions
        else if (action === 'FORWARD_TO_APPROVER') {
            invoice.currentStage = 'APPROVER_PENDING';
            invoice.auditTrail.push({ stage: "VERIFIER_PENDING", action: "FORWARDED", actorRole: "VERIFIER", actorName, timestamp, remarks: remarks || "Verified and Forwarded." });
        } else if (action === 'RETURN_TO_CREATOR') {
            if (!remarks) throw new Error("Remarks are mandatory for returning");
            invoice.currentStage = 'CREATOR_PENDING'; // Return to previous stage
            invoice.auditTrail.push({ stage: "VERIFIER_PENDING", action: "RETURNED", actorRole: "VERIFIER", actorName, timestamp, remarks });
        }

        // Approver Actions
        else if (action === 'MARK_READY_FOR_PAYMENT') {
            invoice.currentStage = 'READY_FOR_PAYMENT';
            invoice.auditTrail.push({ stage: "APPROVER_PENDING", action: "APPROVED", actorRole: "APPROVER", actorName, timestamp, remarks: remarks || "Approved for Payment." });
        }

        invoices[invoiceIndex] = invoice;
        return { success: true, newStage: invoice.currentStage };
    }
};

export default imcService;
