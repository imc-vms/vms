# 🏥 IMC VMS - Vendor Management System

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.1-green.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev)
[![Java](https://img.shields.io/badge/Java-21-orange.svg)](https://www.oracle.com/java)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-336791.svg)](https://www.postgresql.org)
[![Docker](https://img.shields.io/badge/Docker-Supported-2496ED.svg)](https://www.docker.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org)

> A comprehensive full-stack **Vendor Management System** designed for government institutions to streamline vendor registration, invoice submission, and multi-level approval workflows with robust security and audit trails.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the Application](#running-the-application)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [Development Workflow](#development-workflow)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [License](#license)
- [Contact & Support](#contact--support)

---

## Overview

IMC VMS is a complete vendor management solution built for the Indian Medical Center (IMC) and similar government/institutional buyers. The system enables:

- **Vendors** to register, submit invoices, and track approval status
- **Internal Teams** (Creators, Verifiers, Approvers) to manage complex approval workflows
- **Administrators** to generate reports and monitor vendor performance
- **Audit Compliance** through comprehensive action logs and approval trails

The system is built with enterprise-grade security, multi-role authorization, and scalable architecture suitable for high-volume transaction processing.

---

## Key Features

### Authentication & Authorization

- Role-based access control (RBAC) with 4 user roles:
  - **VENDOR**: Submit and manage invoices
  - **CREATOR**: Prepare invoices and tender information
  - **VERIFIER**: Review invoices for compliance
  - **APPROVER**: Final approval and payment authorization
- JWT-based stateless authentication
- Secure password hashing with BCrypt
- Session management with refresh tokens

### vendor Management

- **Multi-step Registration**:
  - Firm information (type, name, registration details)
  - Tax identification (PAN, GSTIN)
  - Compliance info (MSME registration, Aadhaar)
  - Address and contact details
  - Profile photo upload
- Vendor approval workflow (PENDING → APPROVED/REJECTED)
- Vendor directory and search capabilities
- Profile management and updates
- Status tracking and audit history

### Invoice Management

- **Create & Submit Invoices**:
  - Tender reference linking
  - Work description and details
  - Automatic GST calculation (CGST, SGST)
  - Multiple invoice format support
  - Document attachment (bills, receipts, etc.)
- **Track Invoice Status**:
  - PENDING_CREATION
  - PENDING_VERIFICATION
  - PENDING_APPROVAL
  - APPROVED
  - REJECTED
  - READY_FOR_PAYMENT
- Real-time status updates and notifications
- Invoice history and audit trail

### Workflow Management

- Multi-stage approval process
- Status tracking at each stage
- Reason capture for rejections
- Action comments and notes
- Complete audit trail with timestamps
- Email notifications at each stage

### Dashboard & Analytics

- **Role-specific dashboards**:
  - Vendor dashboard: invoice stats, pending actions, payment status
  - Creator dashboard: invoice creation queue, verification pending
  - Verifier dashboard: pending reviews, approval queue
  - Approver dashboard: final approvals, payment processing
- **Analytics & Reporting**:
  - Invoice statistics (counts by status)
  - Vendor performance metrics
  - Approval turnaround time
  - Payment tracking
  - Export reports (PDF, Excel)

### Internationalization

- **Multi-language support**:
  - English (en)
  - Hindi (hi)
- Language-aware UI and notifications
- Seamless language switching

### Communication

- Email notifications for key events:
  - Vendor registration confirmation
  - Invoice submission acknowledgment
  - Approval/rejection notifications
  - Payment authorization alerts
- Configurable email templates
- Support for SMTP email providers (Gmail, enterprise mail servers)

### Security Features

- JWT token-based authentication
- Role-based endpoint authorization
- Input validation and sanitization
- SQL injection prevention (ORM-based queries)
- CORS configuration for frontend-backend communication
- Secure password policies
- Account status management (ACTIVE/DISABLED)

---

## Project Structure

```
VMS/
├── vms-backend/                          # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/imc/vms_backend/
│   │   │   │   ├── config/              # Security, JPA, CORS configs
│   │   │   │   ├── controller/          # REST API endpoints
│   │   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   │   ├── email/               # Email service
│   │   │   │   ├── entity/              # JPA entities (User, Vendor, Invoice, etc.)
│   │   │   │   ├── exception/           # Custom exceptions
│   │   │   │   ├── repository/          # Data access layer
│   │   │   │   ├── services/            # Business logic
│   │   │   │   ├── util/                # Utility classes
│   │   │   │   └── VmsBackendApplication.java
│   │   │   └── resources/
│   │   │       └── application.yml      # Configuration
│   │   └── test/                        # Unit & Integration tests
│   ├── pom.xml                          # Maven dependencies
│   ├── Dockerfile                       # Docker containerization
│   ├── DATABASE.md                      # Database schema documentation
│   └── mvnw/mvnw.cmd                    # Maven wrapper scripts
│
├── vms-frontend/                         # React Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/                    # Login, registration, protected routes
│   │   │   ├── common/                  # Reusable components (Button, Modal, etc.)
│   │   │   ├── home/                    # Home page sections
│   │   │   ├── layout/                  # Navigation, dashboard layouts
│   │   │   └── vendor/                  # Vendor-specific components
│   │   ├── pages/
│   │   │   ├── auth/                    # Login pages
│   │   │   ├── dashboard/               # Role-based dashboards
│   │   │   ├── imc/                     # IMC staff pages
│   │   │   ├── Home.jsx                 # Landing page
│   │   │   ├── VendorRegistration.jsx   # Registration flow
│   │   │   ├── About.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── ContactSupport.jsx
│   │   │   ├── Terms/Privacy pages
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── apiClient.js             # Axios HTTP client
│   │   ├── i18n/
│   │   │   ├── index.js                 # i18next config
│   │   │   └── locales/                 # Translation files (en.json, hi.json)
│   │   ├── styles/
│   │   │   ├── globals.css              # Global styles
│   │   │   ├── theme.css                # Theme colors
│   │   │   └── government-theme.css     # Government branding
│   │   ├── utils/
│   │   │   └── validation.js            # Form validation utilities
│   │   ├── App.jsx                      # Main app component
│   │   ├── main.jsx                     # React entry point
│   │   └── vite-env.d.ts               # Vite type definitions
│   ├── package.json                     # NPM dependencies
│   ├── vite.config.ts                   # Vite build configuration
│   ├── tsconfig.json                    # TypeScript configuration
│   ├── eslint.config.js                 # ESLint rules
│   ├── postcss.config.mjs                # PostCSS configuration
│   └── index.html                       # HTML entry point
│
├── README.md                            # This file
├── LICENSE                              # MIT License
└── .gitignore                           # Git ignore rules
```

---

## Tech Stack

### Backend

| Technology          | Version | Purpose                        |
| ------------------- | ------- | ------------------------------ |
| **Spring Boot**     | 4.0.1   | Web framework                  |
| **Java**            | 21      | Programming language           |
| **PostgreSQL**      | Latest  | Database                       |
| **Spring Data JPA** | Latest  | ORM & data access              |
| **Spring Security** | Latest  | Authentication & authorization |
| **JWT (JJWT)**      | 0.11.5  | Token generation & validation  |
| **Spring Mail**     | Latest  | Email notifications            |
| **Lombok**          | Latest  | Boilerplate reduction          |
| **Maven**           | 3.9.9   | Dependency management          |
| **Docker**          | Latest  | Containerization               |

### Frontend

| Technology        | Version | Purpose                 |
| ----------------- | ------- | ----------------------- |
| **React**         | 19.0    | UI framework            |
| **TypeScript**    | 5.9     | Type safety             |
| **Vite**          | 7.3.1   | Build tool & dev server |
| **React Router**  | 7.13    | Client-side routing     |
| **Axios**         | 1.13.4  | HTTP client             |
| **i18next**       | 25.8.13 | Internationalization    |
| **Lucide React**  | 0.563   | Icon library            |
| **Framer Motion** | 12.29.2 | Animations              |
| **ESLint**        | 9.39.1  | Code linting            |

### Database

- **Primary DB**: PostgreSQL 12+
- **Schema Management**: Hibernate (JPA DDL auto-update)
- **Connection Pool**: HikariCP (Spring default)

---

## System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
│  React 19 | TypeScript | Vite | React Router | i18n             │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTPS/REST API
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                 API GATEWAY / LOAD BALANCER                      │
│                                                                   │
└──────────────────────────┬──────────────────────────────────────┘
                           │
┌──────────────────────────↓──────────────────────────────────────┐
│              SPRING BOOT APPLICATION SERVER                      │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              SECURITY LAYER (Spring Security)            │   │
│  │  ├─ JWT Token Validation                                 │   │
│  │  ├─ CORS Configuration                                   │   │
│  │  └─ Role-Based Access Control                            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           CONTROLLER LAYER (REST Endpoints)              │   │
│  │  ├─ AuthController       (Login, Token Refresh)          │   │
│  │  ├─ VendorController     (Registration, Profile)         │   │
│  │  ├─ VendorInvoiceController (Create, Submit)             │   │
│  │  ├─ CreatorController    (Invoice Prep)                  │   │
│  │  ├─ VerifierController   (Invoice Review)                │   │
│  │  └─ ApproverController   (Final Approval)                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           SERVICE LAYER (Business Logic)                 │   │
│  │  ├─ AuthService          (Authentication)                │   │
│  │  ├─ VendorService        (Vendor Management)             │   │
│  │  ├─ InvoiceService       (Invoice Processing)            │   │
│  │  ├─ ApprovalService      (Workflow Logic)                │   │
│  │  ├─ EmailService         (Notifications)                 │   │
│  │  └─ ReportService        (Analytics)                     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │      REPOSITORY LAYER (Data Access - Spring Data JPA)    │   │
│  │  ├─ UserRepository                                        │   │
│  │  ├─ VendorRepository                                      │   │
│  │  ├─ InvoiceRepository                                     │   │
│  │  └─ InvoiceActionLogRepository                            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              EMAIL SERVICE (Notifications)                │   │
│  │  └─ Spring Mail with JavaMailSender                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
└──────────────────────────┬──────────────────────────────────────┘
                           │ JDBC/JPA
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│              PostgreSQL Database                                 │
│                                                                   │
│  Tables:                                                         │
│  ├─ users          (Authentication)                             │
│  ├─ vendors        (Vendor Details)                             │
│  ├─ invoices       (Invoice Records)                            │
│  ├─ invoice_action_logs (Audit Trail)                           │
│  └─ documents      (File References)                            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### User Roles & Permissions

| Role         | Permissions                                                          | Responsibilities                                              |
| ------------ | -------------------------------------------------------------------- | ------------------------------------------------------------- |
| **VENDOR**   | Submit invoices, view own invoices, manage profile, upload documents | Create invoices, track approval status, respond to rejections |
| **CREATOR**  | Prepare invoices, link to tenders, organize data                     | Validate vendor data, prepare invoices for verification       |
| **VERIFIER** | Review invoices, check compliance, provide feedback                  | Verify invoice details, tax calculations, documentation       |
| **APPROVER** | Approve/reject invoices, authorize payments, access reports          | Final approval, payment authorization, report generation      |
| **ADMIN**    | Manage users, system configuration, view all data                    | System maintenance, user management, compliance audits        |

---

## Getting Started

### Prerequisites

Ensure you have the following installed on your system:

#### Backend Prerequisites

- **Java JDK 21+** → [Download](https://www.oracle.com/java/technologies/downloads/#java21)
- **Maven 3.9+** → [Download](https://maven.apache.org/download.cgi)
- **PostgreSQL 12+** → [Download](https://www.postgresql.org/download/)
- **Git** → [Download](https://git-scm.com/download)

#### Frontend Prerequisites

- **Node.js 18+** → [Download](https://nodejs.org/)
- **npm 9+** (comes with Node.js)
- **Git** → [Download](https://git-scm.com/download)

#### Verification

```bash
# Check Java version
java -version

# Check Maven version
mvn -version

# Check PostgreSQL version
psql --version

# Check Node.js version
node --version
npm --version

# Check Git version
git --version
```

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/vms.git
cd vms
```

#### 2. Setup Backend

```bash
cd vms-backend

# Build the project (downloads dependencies and compiles)
mvn clean install

# Or use Maven wrapper (no Maven installation needed)
./mvnw clean install
```

#### 3. Setup Frontend

```bash
cd ../vms-frontend

# Install dependencies
npm install

# Install specific versions if needed
npm install --legacy-peer-deps
```

### Environment Configuration

#### Backend Configuration

Create a `.env.properties` file in the `vms-backend` directory:

```properties
# Database Configuration
DB_URL=jdbc:postgresql://localhost:5432/imc_vms?stringtype=unspecified
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password

# Email Configuration (Gmail example)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password

# JWT Configuration (optional - defaults provided in application.yml)
JWT_SECRET_KEY=your_secret_key_here_minimum_256_bits_long
JWT_ACCESS_TOKEN_EXPIRATION_MS=900000
JWT_REFRESH_TOKEN_EXPIRATION_MS=604800000

# Server Port (optional - defaults to 8080)
PORT=8080
```

**Note**: Create Gmail App Password:

1. Enable 2-Factor Authentication on your Gmail account
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Generate app password for Mail
4. Use this password in `MAIL_PASSWORD`

#### Frontend Configuration

Create a `.env` file in the `vms-frontend` directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8080/api
VITE_API_TIMEOUT=10000

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=true
```

### Database Setup

#### 1. Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE imc_vms;

# Create user (optional - if using different credentials)
CREATE USER vms_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE imc_vms TO vms_user;

# Exit psql
\q
```

#### 2. Schema Auto-Creation

The schema will be automatically created by Hibernate on first application startup. You can verify by:

```bash
# Connect to the database
psql -U postgres -d imc_vms

# List tables
\dt

# Exit
\q
```

For detailed database schema documentation, see [vms-backend/DATABASE.md](vms-backend/DATABASE.md)

### Running the Application

#### Start Backend Server

```bash
cd vms-backend

# Using Maven
mvn spring-boot:run

# Or using Maven wrapper
./mvnw spring-boot:run

# Or run the JAR directly
java -jar target/vms-backend-0.0.1-SNAPSHOT.jar
```

Backend will start at: `http://localhost:8080`

#### Start Frontend Development Server

```bash
cd vms-frontend

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Frontend will start at: `http://localhost:5173`

#### Verify Installation

1. **Backend**: Visit `http://localhost:8080/swagger-ui.html` (if Swagger enabled)
2. **Frontend**: Visit `http://localhost:5173` - you should see the login page
3. **Database**: Verify tables created using psql

#### Sample Test Credentials

After first run, you can create test users via the API or database scripts.

---

## 📊 Database Setup

### Database Schema Overview

The system uses PostgreSQL with the following core tables:

- **users**: User accounts with roles and authentication
- **vendors**: Vendor profile information
- **invoices**: Invoice records with amounts and status
- **invoice_action_logs**: Audit trail for all invoice actions
- **documents**: File attachments and references

For complete schema details including all columns, constraints, and relationships, see:
→ [Database Documentation](vms-backend/DATABASE.md)

### Backup & Restore

```bash
# Backup database
pg_dump -U postgres -d imc_vms > imc_vms_backup.sql

# Restore database
psql -U postgres -d imc_vms < imc_vms_backup.sql
```

---

## 📡 API Documentation

### Authentication Endpoints

```
POST   /api/auth/login              - User login
POST   /api/auth/refresh-token      - Refresh JWT token
POST   /api/auth/logout             - User logout
```

### Vendor Endpoints

```
POST   /api/vendors/register        - Register new vendor
GET    /api/vendors/:id             - Get vendor details
PUT    /api/vendors/:id             - Update vendor profile
GET    /api/vendors                 - List all vendors
```

### Invoice Endpoints (Vendor)

```
POST   /api/vendor/invoices         - Create invoice
GET    /api/vendor/invoices         - List user's invoices
GET    /api/vendor/invoices/:id     - Get invoice details
PUT    /api/vendor/invoices/:id     - Update invoice
DELETE /api/vendor/invoices/:id     - Delete invoice
POST   /api/vendor/invoices/:id/submit - Submit invoice for approval
```

### Approval Workflow Endpoints

```
GET    /api/creator/invoices        - Get invoices for creation
GET    /api/verifier/invoices       - Get invoices for verification
GET    /api/approver/invoices       - Get invoices for approval
PUT    /api/approver/invoices/:id/approve   - Approve invoice
PUT    /api/approver/invoices/:id/reject    - Reject invoice
```

### Dashboard Endpoints

```
GET    /api/vendor/dashboard/counts      - Vendor dashboard stats
GET    /api/creator/dashboard/counts     - Creator dashboard stats
GET    /api/verifier/dashboard/counts    - Verifier dashboard stats
GET    /api/approver/dashboard/counts    - Approver dashboard stats
```

### Report Endpoints

```
GET    /api/reports/invoices        - Generate invoice report
GET    /api/reports/vendors         - Generate vendor report
GET    /api/reports/approval-stats  - Approval statistics
```

For detailed API documentation with request/response examples:
→ Swagger UI: `http://localhost:8080/swagger-ui.html`

---

## Contributing

We welcome contributions from the community! Whether you're fixing bugs, adding features, or improving documentation, your help makes this project better.

### Types of Contributions Welcome

- **Bug Fixes**: Report and fix issues
- **Features**: Add new functionality
- **Documentation**: Improve docs and guides
- **UI/UX**: Enhance user interface
- **Tests**: Add unit and integration tests
- **Performance**: Optimize code and queries
- **Localization**: Add new language support
- **Accessibility**: Improve WCAG compliance

### Contribution Process

#### 1. Fork the Repository

```bash
# Go to GitHub and fork the repository
# Then clone your fork
git clone https://github.com/your-username/vms.git
cd vms
```

#### 2. Create a Feature Branch

```bash
# Create and checkout a new branch
git checkout -b feature/your-feature-name
# or for bug fixes
git checkout -b fix/issue-number-brief-description
```

**Branch Naming Convention**:

- Features: `feature/descriptive-name`
- Bug fixes: `fix/issue-number-description`
- Documentation: `docs/what-was-updated`
- Tests: `test/what-was-tested`

#### 3. Make Your Changes

```bash
# Make your changes following the coding standards
# Commit with clear, descriptive messages
git add .
git commit -m "feat: add new invoice filtering feature"
git commit -m "fix: #123 resolve null pointer exception in vendor service"
```

**Commit Message Guidelines**:

- Use present tense: "add feature" not "added feature"
- Reference issues: "fix: #123 describe the fix"
- Be descriptive and concise
- Format: `<type>: <subject>` where type is:
  - `feat`: New feature
  - `fix`: Bug fix
  - `docs`: Documentation changes
  - `style`: Code style changes
  - `refactor`: Code refactoring
  - `test`: Adding tests
  - `chore`: Build, dependencies, etc.

#### 4. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

#### 5. Create a Pull Request

1. Go to the original repository
2. Click "New Pull Request"
3. Select your feature branch
4. Fill in the PR template with:
   - Description of changes
   - Related issues (closes #123)
   - Screenshots (for UI changes)
   - Testing done
   - Checklist completion

### Pull Request Template

```markdown
## Description

Brief description of what this PR does.

## Type of Change

- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature causing existing functionality to change)
- [ ] Documentation update

## Related Issues

Closes #(issue number)

## How Has This Been Tested?

Description of testing performed.

## Screenshots (if applicable)

Add screenshots for UI changes.

## Checklist

- [ ] My code follows the style guidelines
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests passed locally with my changes
```

### Coding Standards

#### Backend (Java/Spring Boot)

- Follow [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- Use meaningful variable names
- Keep methods focused and small
- Add JavaDoc for public methods
- Write unit tests for new features
- Use Spring annotations properly
- Follow REST conventions for APIs

#### Frontend (React/TypeScript)

- Follow [Airbnb React/JSX Style Guide](https://github.com/airbnb/javascript/tree/master/react)
- Use TypeScript for type safety
- Use functional components with hooks
- Follow naming conventions: PascalCase for components, camelCase for functions
- Add prop-types or TypeScript interfaces
- Write descriptive comments
- Keep components reusable and focused
- Add unit tests using Jest

#### General

- Write clear commit messages
- Update documentation with changes
- Test before submitting PR
- Keep commits atomic (one logical change per commit)
- No console logs in production code
- Follow DRY (Don't Repeat Yourself) principle
- Add error handling and logging
- Optimize performance-critical code

### Testing

Before submitting a PR, ensure all tests pass:

```bash
# Backend tests
cd vms-backend
mvn test

# Frontend tests
cd ../vms-frontend
npm run test
```

### Getting Help

- Read the [documentation](vms-backend/DATABASE.md)
- Open an issue with your question
- Contact the maintainers
- Check existing issues for solutions

---

## Development Workflow

### Local Development Setup

1. **Backend Development**

```bash
cd vms-backend

# Start with continuous reload
mvn spring-boot:run

# With specific profile
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"
```

2. **Frontend Development**

```bash
cd vms-frontend

# Start dev server with hot reload
npm run dev

# Watch for file changes and lint
npm run lint -- --fix
```

### Code Structure Tips

- **Backend**: Focus on services folder for business logic
- **Frontend**: Components are organized by feature, pages by route
- **Database**: See DATABASE.md for schema details
- **Configuration**: Centralized in application.yml and .env files

### Debugging

#### Backend Debugging

```bash
# Enable debug logging
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Ddebug"

# Or configure in IDE (IntelliJ, Eclipse, etc.)
```

#### Frontend Debugging

- Use browser DevTools (F12)
- React DevTools browser extension
- Network tab for API calls

---

## 🐳 Deployment

### Docker Deployment

#### Build Docker Images

```bash
# Build backend image
cd vms-backend
docker build -t imc-vms-backend:latest .

# Build frontend image (create Dockerfile first)
cd ../vms-frontend
docker build -t imc-vms-frontend:latest .
```

#### Run with Docker Compose

Create `docker-compose.yml`:

```yaml
version: "3.8"

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: imc_vms
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build:
      context: ./vms-backend
      dockerfile: Dockerfile
    environment:
      DB_URL: jdbc:postgresql://postgres:5432/imc_vms
      DB_USERNAME: postgres
      DB_PASSWORD: postgres
      MAIL_HOST: smtp.gmail.com
      MAIL_PORT: 587
      MAIL_USERNAME: ${MAIL_USERNAME}
      MAIL_PASSWORD: ${MAIL_PASSWORD}
    ports:
      - "8080:8080"
    depends_on:
      - postgres

  frontend:
    build:
      context: ./vms-frontend
      dockerfile: Dockerfile
    ports:
      - "5173:5173"
    depends_on:
      - backend

volumes:
  postgres_data:
```

```bash
# Run all services
docker-compose up -d

# Stop services
docker-compose down
```

### Cloud Deployment

#### Deploy to Render, Railway, or Heroku

1. Push code to GitHub
2. Connect repository to deployment platform
3. Set environment variables
4. Deploy automatically

**Environment Variables for Production**:

```
DB_URL=your_production_db_url
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email
MAIL_PASSWORD=your_app_password
JWT_SECRET_KEY=your_secure_random_key
PORT=8080
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### Backend Issues

**Issue**: Database connection failed

```
Error: FATAL: role "postgres" does not exist
```

**Solution**:

```bash
# Install PostgreSQL if not installed
# Or create the postgres user
psql -U postgres -c "CREATE USER postgres WITH CREATEDB;"
```

**Issue**: Port 8080 already in use

```
Error: Web server failed to start. Port 8080 was already in use
```

**Solution**:

```bash
# Change port in application.yml or via environment
export SERVER_PORT=8081
mvn spring-boot:run
```

**Issue**: Maven build fails

```
Error: [ERROR] COMPILATION ERROR
```

**Solution**:

```bash
# Clean and rebuild
mvn clean install -DskipTests
# Check Java version is 21+
java -version
```

#### Frontend Issues

**Issue**: Port 5173 already in use

```bash
# Use different port
npm run dev -- --port 5174
```

**Issue**: Dependencies conflict

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

**Issue**: CORS error from API

```
Error: Access to XMLHttpRequest blocked by CORS policy
```

**Solution**: Ensure backend CORS is configured for frontend URL in `application.yml`

#### Database Issues

**Issue**: Schema not created automatically

```bash
# Manually create schema (migrations will improve this)
# Or set in application.yml: spring.jpa.hibernate.ddl-auto=create
```

**Issue**: Connection pool exhausted

```
Error: HikariPool - Connection is not available
```

**Solution**: Check database connection limits or increase pool size in `application.yml`

### Getting More Help

- Check [DATABASE.md](vms-backend/DATABASE.md) for schema issues
- Search [GitHub Issues](https://github.com/Noorujoye/vms/issues)
- Open a new issue with:
- Error message
- Steps to reproduce
- Your environment (OS, Java version, Node version)
- Screenshots if applicable

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What This Means:

- You can use this project for personal or commercial purposes
- You can modify the code
- You can distribute the software
- You must include the license and copyright notice
- The authors are not liable for any issues

---

## Contact & Support

### Get in Touch

- **Email**: [joyenooru@gmail.com]
- **GitHub Issues**: [Report bugs or request features](https://github.com/Noorujoye/vms/issues)
- **GitHub Discussions**: [Ask questions and discuss ideas](https://github.com/yourusername/vms/discussions)
- **Twitter**: [@yourusername]
- **LinkedIn**: [noorainwarsi]

### Community

- Join our community discussions
- Share your feedback and suggestions
- Help other contributors
- Contribute to the project

### Support This Project

If you find this project useful:

- Star the repository
- Share with your network
- Report issues and suggest improvements
- Contribute code or documentation

---

## Acknowledgments

### Contributors

Thanks to all contributors who have helped improve this project!

### Technologies Used

- [Spring Boot](https://spring.io/projects/spring-boot)
- [React](https://react.dev)
- [PostgreSQL](https://www.postgresql.org)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)

### Inspiration

Built to streamline vendor management for government institutions and enhance procurement efficiency.

---

## Project Stats

- **Language**: Java (Backend), TypeScript/React (Frontend)
- **Database**: PostgreSQL
- **License**: MIT
- **Latest Release**: v0.0.1
- **Java Version**: 21+
- **Node Version**: 18+

---

## Roadmap

### Upcoming Features

- [ ] Payment gateway integration
- [ ] Advanced analytics and reporting
- [ ] Mobile app (React Native)
- [ ] Vendor rating system
- [ ] Automated invoice reminders
- [ ] Bulk upload capabilities
- [ ] API rate limiting and throttling
- [ ] Advanced search and filtering
- [ ] Vendor performance scoring
- [ ] Multi-language support (add more languages)

### Technical Improvements

- [ ] Comprehensive unit test coverage
- [ ] Performance optimization
- [ ] API caching strategies
- [ ] Database query optimization
- [ ] Microservices architecture (future)
- [ ] GraphQL API support
- [ ] WebSocket for real-time updates

---

**Made for efficient vendor management**

---

## Quick Reference

| Action                | Command                                          |
| --------------------- | ------------------------------------------------ |
| Clone repo            | `git clone https://github.com/Noorujoye/vms.git` |
| Install backend deps  | `cd vms-backend && mvn clean install`            |
| Install frontend deps | `cd vms-frontend && npm install`                 |
| Start backend         | `cd vms-backend && mvn spring-boot:run`          |
| Start frontend        | `cd vms-frontend && npm run dev`                 |
| Run tests             | `mvn test` / `npm test`                          |
| Build frontend        | `npm run build`                                  |
| Create PR             | Fork → Branch → Commit → Push → PR               |
| Report bug            | Open GitHub Issue with details                   |

---

**Last Updated**: 2026-06-07 | **Version**: 1.0 | **Status**: Active Development
