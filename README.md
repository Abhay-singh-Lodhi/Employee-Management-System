# 🏢 Employee Management System (EMS)

A full-stack, enterprise-ready **Employee Management System** built with **Play Framework (Java 11)** on the backend and **React + TypeScript (Vite)** on the frontend. The system provides role-based administration for managing employees, leave request workflows, ACID transaction safeguards, and modern single-screen responsive dashboards.

---

## 🌟 Key Architectural & Feature Highlights

### 🎨 Single-Screen 100vh UI Design System
- **Zero Vertical Scrollbars**: Redesigned **Employees Directory** and **Leave Requests** screens into strict 100vh viewport layouts with dedicated top margin navbar clearance.
- **Optimized Page Density**: Default **7 records per page** fetch with sticky **"← Previous Page"** and **"Next Page →"** pagination controls.
- **Interactive Summary Pills**: Quick status filters (`All`, `Pending`, `Approved`, `Rejected`) with real-time counter updates.

### 🛡️ ACID Database Transaction Safeguards
- **Explicit Transaction Boundaries**: All data-mutating operations (employee onboarding, updates, soft-deletes, leave submissions, and status approvals/rejections) are wrapped inside `io.ebean.DB.beginTransaction()`.
- **Automatic Rollback Protection**: Guarantees that any runtime exception automatically rolls back partial database changes, preventing dirty data or orphaned records.

### ⚙️ JVM & Memory Optimization
- **Metaspace & Heap Tuning**: Pre-configured [`.jvmopts`](file:///Users/abhaysinghlodhi/Downloads/EMS/Backend/.jvmopts) and [`.sbtopts`](file:///Users/abhaysinghlodhi/Downloads/EMS/Backend/.sbtopts) (`-XX:MaxMetaspaceSize=512m -Xmx2048m`) to prevent `java.lang.OutOfMemoryError: Metaspace` during dynamic class reloading in Play Dev Mode.

### 🧪 Automated Testing Suite
- **Comprehensive Unit & Integration Tests**: Automated tests via `sbt test` covering REST API route response codes, input validation, and Ebean transaction rollback assertions ([`TransactionalTest.java`](file:///Users/abhaysinghlodhi/Downloads/EMS/Backend/test/services/TransactionalTest.java)).

---

## 🛠️ Tech Stack

### **Backend**
- **Language & Runtime**: Java 11
- **Framework**: Play Framework 2.9 (Java API)
- **ORM / Persistence**: Ebean ORM 17.1 (MySQL 8)
- **Dependency Injection**: Google Guice
- **Security**: JWT (`jjwt`), BCrypt Password Encryption
- **Rate Limiting**: Bucket4j Token Bucket (`@RateLimit`)
- **Build Tool**: SBT 1.12

### **Frontend**
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite 8
- **HTTP Client**: Axios
- **Styling & Icons**: Custom Modern CSS (Glassmorphism & Gradients), Lucide Icons

---

## 📂 Project Structure

```
Employee-Management-System
│
├── Backend
│   ├── app
│   │   ├── actions         # Custom Action Interceptors (@RequireRole, @RateLimit)
│   │   ├── controllers     # Auth, Employee, Leave, and Dashboard Controllers
│   │   ├── dto             # Data Transfer Objects
│   │   ├── models          # Ebean Database Entities (Employee, LeaveRequest)
│   │   ├── repositories    # Repository Layer Implementations
│   │   ├── services        # Business Logic & Service Layer (ACID Transactions)
│   │   └── utils           # JwtUtil, ResponseUtil
│   ├── conf                # Routes & Application Configuration
│   ├── test                # Controller & Transactional Integration Test Suite
│   ├── .jvmopts            # JVM Memory Tuning (Metaspace & Heap)
│   ├── .sbtopts            # SBT Launcher Parameters
│   └── build.sbt           # Build Configuration & Dependencies
│
├── Frontend
│   ├── src
│   │   ├── api             # Axios Instance & Interceptors
│   │   ├── layouts         # Admin & Employee Dashboard Layouts
│   │   ├── pages           # AdminDashboard, Employees, Leaves, EmployeeDashboard
│   │   └── styles          # Single-Screen 100vh CSS Stylesheets
│   └── package.json
│
├── Screenshots             # Application Screenshots
└── README.md
```

---

## 📸 Application Screenshots

### 🔑 Login Screen
<p align="center">
<img src="Screenshots/login.png" width="90%">
</p>

---

### 🛡️ Admin Dashboard
<p align="center">
<img src="Screenshots/admin-dashboard.png" width="90%">
</p>

---

### 👥 Single-Screen Employee Directory (7 Records/Page)
<p align="center">
<img src="Screenshots/employees.png" width="90%">
</p>

---

### 🌴 Single-Screen Leave Requests Management
<p align="center">
<img src="Screenshots/leave-management.png" width="90%">
</p>

---

## ⚙️ Setup & Installation

### Prerequisites
- **JDK 11** installed (`/usr/libexec/java_home -v 11`)
- **SBT** installed
- **Node.js** (v18+) & `npm`
- **MySQL Database** running on port 3306

---

### 1. Backend Setup

```bash
cd Backend

# Configure Database Credentials in environment or conf/application.conf
export DB_URL="jdbc:mysql://localhost:3306/olyv_ems"
export DB_USERNAME="root"
export DB_PASSWORD="yourpassword"

# Set JDK 11 and start Play Backend
export JAVA_HOME=$(/usr/libexec/java_home -v 11)
export PATH="$JAVA_HOME/bin:$PATH"

sbt run
```
*Backend runs at:* `http://localhost:9000`

---

### 2. Frontend Setup

```bash
cd Frontend

# Install Dependencies
npm install

# Start Vite Development Server
npm run dev
```
*Frontend runs at:* `http://localhost:5173`

---

## 🧪 Running Automated Tests

Run the backend unit and integration test suite:

```bash
cd Backend
export JAVA_HOME=$(/usr/libexec/java_home -v 11)
export PATH="$JAVA_HOME/bin:$PATH"

sbt test
```

**Test Output Verification**:
```text
[info] Passed: Total 4, Failed 0, Errors 0, Passed 4
[success] Total time: 4 s
```

---

## 🔐 API Reference Overview

| Endpoint | Method | Role | Description |
| :--- | :--- | :--- | :--- |
| `/login` | `POST` | Public | Authenticates user & returns JWT token |
| `/api/editpass` | `PUT` | Employee/Admin | Password modification |
| `/api/employees` | `GET` | Admin | Paginated employee list (search & filter) |
| `/api/employees` | `POST` | Admin | Add new employee (Atomic creation) |
| `/api/employees/:id` | `GET/PUT/DELETE` | Admin | Employee details, updates & soft-delete |
| `/api/leaves` | `GET` | Admin | Paginated leave requests |
| `/api/leaves/approve/:id` | `PUT` | Admin | Transactional leave approval |
| `/api/leaves/reject/:id` | `PUT` | Admin | Transactional leave rejection |
| `/api/employee/dashboard` | `GET` | Employee | Single-page employee portal data |
| `/api/employee/leaves` | `POST` | Employee | Apply for leave |

---

## 👨‍💻 Author

**Abhay Singh Lodhi**
- GitHub: [Abhay-singh-Lodhi](https://github.com/Abhay-singh-Lodhi)

---

⭐ **If you found this project helpful, please consider giving it a star on GitHub!**
