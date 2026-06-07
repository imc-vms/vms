# IMC VMS Database Documentation

## 1. Database Configuration
Based on `application.yml`, the project is configured to use **PostgreSQL**.

- **Database Name**: `imc_vms`
- **Host**: `localhost`
- **Port**: `5432`
- **Username**: `postgres`
- **Password**: `postgres`
- **JDBC URL**: `jdbc:postgresql://localhost:5432/imc_vms?stringtype=unspecified`
- **DDL Auto**: `update` (Hibernate will update the schema automatically)

---

## 2. Entity Relationship Diagram (ERD) Overview

The database consists of the following core entities:
1.  **Users**: Central authentication entity.
2.  **Vendors**: Extended profile for users with the `VENDOR` role.
3.  **Invoices**: Invoices submitted by vendors.
4.  **InvoiceActionLogs**: Audit trail for invoice approval workflow.
5.  **Documents**: Generic file storage for uploads linked to entities.

### Relationships
- **User** has a **One-to-One** relationship with **Vendor** (a User can be a Vendor).
- **Vendor** has a **One-to-Many** relationship with **Invoice** (a Vendor submits multiple Invoices).
- **Invoice** has a **One-to-Many** relationship with **InvoiceActionLog** (an Invoice has multiple history logs).
- **User** has a **One-to-Many** relationship with **InvoiceActionLog** (a User performs multiple actions).
- **User** has a **One-to-Many** relationship with **Document** (files are uploaded by users).

---

## 3. Database Schema Details

### 3.1. Table: `users`
Stores login credentials and role information.

| Column Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PK, Auto Inc | Unique User ID |
| `email` | VARCHAR | Unique, Not Null | User email (used for login) |
| `password_hash` | VARCHAR | Not Null | BCrypt hashed password |
| `role` | VARCHAR | Not Null, Enum | Role of the user |
| `status` | VARCHAR | Not Null, Enum | Account status (ACTIVE/DISABLED) |

**Enums:**
- `Role`: `VENDOR`, `CREATOR`, `VERIFIER`, `APPROVER`
- `UserStatus`: `ACTIVE`, `DISABLED`

---

### 3.2. Table: `vendors`
Stores detailed profile information for registered vendors.

| Column Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PK, Auto Inc | Unique Vendor ID |
| `user_id` | BIGINT | FK (users.id), Unique | Link to User account |
| `firm_type` | VARCHAR | Not Null | Type of firm |
| `firm_name` | VARCHAR | Not Null | Name of the firm |
| `registration_number`| VARCHAR | | Registration number |
| `registration_date` | DATE | | Date of registration |
| `msme_number` | VARCHAR | | MSME number |
| `pan_number` | VARCHAR(10)| Unique, Not Null | PAN number |
| `gstin_number` | VARCHAR(15)| Not Null | GSTIN number |
| `address_line` | VARCHAR | Not Null | Address |
| `city` | VARCHAR | Not Null | City |
| `district` | VARCHAR | Not Null | District |
| `state` | VARCHAR | Not Null | State |
| `pincode` | VARCHAR(6) | Not Null | Pincode |
| `authorized_person_name` | VARCHAR | Not Null | Contact person name |
| `authorized_person_mobile` | VARCHAR(15)| Not Null | Contact person mobile |
| `authorized_person_aadhaar`| VARCHAR(12)| Not Null | Contact person Aadhaar |
| `status` | VARCHAR | Enum | Approval status |
| `created_at` | TIMESTAMP | Not Null | Record creation time |
| `approved_at` | TIMESTAMP | | When vendor was approved |
| `updated_at` | TIMESTAMP | | Last update time |

**Enums:**
- `VendorStatus`: `PENDING`, `APPROVED`, `REJECTED`

---

### 3.3. Table: `invoices`
Stores invoices submitted by vendors.

| Column Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PK, Auto Inc | Unique Invoice ID |
| `vendor_id` | BIGINT | FK (vendors.id) | The vendor who submitted |
| `tender_reference_number` | VARCHAR(50)| Not Null | Reference to tender |
| `vendor_invoice_number` | VARCHAR | Not Null | Invoice number from vendor |
| `work_description` | VARCHAR(300)| | Description of work |
| `base_amount` | DECIMAL(12,2)| Not Null | Base amount |
| `cgst_amount` | DECIMAL(12,2)| Not Null | CGST amount |
| `sgst_amount` | DECIMAL(12,2)| Not Null | SGST amount |
| `total_amount` | DECIMAL(12,2)| Not Null | Total including taxes |
| `invoice_date` | DATE | Not Null | Date of invoice |
| `status` | VARCHAR | Enum | Current workflow status |
| `created_at` | TIMESTAMP | Not Null | Submission timestamp |

**Constraints:**
- Unique Constraint on `(vendor_id, vendor_invoice_number)`

**Enums:**
- `InvoiceStatus`:
    - `DRAFT`
    - `SUBMITTED` (Pending Creator Review)
    - `CREATOR_APPROVED` (Pending Verifier Review)
    - `CREATOR_REJECTED`
    - `VERIFIER_APPROVED` (Pending Approver Review)
    - `VERIFIER_REJECTED`
    - `APPROVER_REJECTED`
    - `READY_FOR_PAYMENT` (Final Approved)

---

### 3.4. Table: `invoice_action_logs`
Tracks the history of actions on an invoice (approvals, rejections, etc).

| Column Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PK, Auto Inc | Unique Log ID |
| `invoice_id` | BIGINT | FK (invoices.id) | The invoice being acted upon |
| `action_by_user_id` | BIGINT | FK (users.id) | User performing the action |
| `role` | VARCHAR | Enum | Role of user at time of action |
| `from_status` | VARCHAR | Enum | Status before action |
| `to_status` | VARCHAR | Enum | Status after action |
| `remarks` | VARCHAR | | Comments/Remarks |
| `actionTimestamp` | TIMESTAMP | | Time of action |

---

### 3.5. Table: `documents`
Stores metadata for uploaded files.

| Column Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PK, Auto Inc | Unique Document ID |
| `entity_type` | VARCHAR | | Type of entity (e.g., "INVOICE") |
| `entity_id` | BIGINT | | ID of the linked entity |
| `file_name` | VARCHAR | | Original file name |
| `file_path` | VARCHAR | | Storage path |
| `file_type` | VARCHAR | | MIME type |
| `uploaded_by_user_id` | BIGINT | FK (users.id) | User who uploaded |
| `uploaded_at` | TIMESTAMP | | Upload timestamp |

---

## 4. SQL Quick Reference (DDL Snippets)

This schema is auto-generated by Hibernate, but here is an approximation of the Create Table statements.

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE vendors (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL REFERENCES users(id),
    firm_name VARCHAR(255) NOT NULL,
    pan_number VARCHAR(10) UNIQUE NOT NULL,
    gstin_number VARCHAR(15) NOT NULL,
    -- ... other fields
    status VARCHAR(50),
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE invoices (
    id BIGSERIAL PRIMARY KEY,
    vendor_id BIGINT REFERENCES vendors(id),
    vendor_invoice_number VARCHAR(255) NOT NULL,
    tender_reference_number VARCHAR(50) NOT NULL,
    total_amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(50),
    created_at TIMESTAMP NOT NULL,
    UNIQUE(vendor_id, vendor_invoice_number)
);

CREATE TABLE invoice_action_logs (
    id BIGSERIAL PRIMARY KEY,
    invoice_id BIGINT NOT NULL REFERENCES invoices(id),
    action_by_user_id BIGINT NOT NULL REFERENCES users(id),
    from_status VARCHAR(50),
    to_status VARCHAR(50),
    remarks VARCHAR(255),
    actionTimestamp TIMESTAMP
);
```

## 5. Seed Data / Default Users
The application initializes with the following default users if the database is empty (defined in `DataInitializer.java`):

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **CREATOR** | `creator@imc.com` | `password123` | Can create/review invoices initially |
| **VERIFIER** | `verifier@imc.com` | `password123` | Second level approval |
| **APPROVER** | `approver@imc.com` | `password123` | Final financial approval |
| **VENDOR** | `vendor@example.com` | `password123` | Linked to "Default Test Vendor" (Approved) |

**Default Vendor Details:**
- **Firm Name**: Default Test Vendor
- **Firm Type**: Private Ltd
- **PAN**: `ABCDE1234F`
- **GSTIN**: `23ABCDE1234F1Z5`
- **Location**: Indore, MP, 452001

