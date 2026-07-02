# Employee Management System (EMS)

A full-stack **Employee Management System** built using **Play Framework (Java)** and **React + TypeScript (Vite)**. The system enables administrators to efficiently manage employees and leave requests while providing employees with a dedicated portal to manage their profile and leave applications.

---

## 🚀 Features

### 👨‍💼 Admin

- Secure Login
- Dashboard with real-time statistics
- Add Employees
- Edit Employee Details
- Search Employees
- Department-wise Filtering
- View Employee Details
- Approve/Reject Leave Requests
- Role-Based Access Control
- API Rate Limiting

### 👨‍💻 Employee

- Secure Login
- Personal Dashboard
- View Profile
- Apply for Leave
- View Leave History
- Change Password

---

# 🛠️ Tech Stack

### Backend
- Java 11
- Play Framework 2.9
- Ebean ORM
- MySQL
- Guice Dependency Injection
- BCrypt Password Encryption

### Frontend
- React
- TypeScript
- Vite
- Axios
- Bootstrap
- Lucide Icons

### Database
- MySQL

---

# 📂 Project Structure

```
Employee-Management-System
│
├── Backend
│   ├── app
│   ├── conf
│   ├── project
│   ├── public
│   └── build.sbt
│
├── Frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── Screenshots
│
└── README.md
```

---

# ✨ Features Implemented

- Employee CRUD Operations
- Leave Management
- Dashboard Analytics
- Authentication
- Role Based Authorization
- Route Protection
- Password Encryption using BCrypt
- Token Bucket Rate Limiting
- REST APIs
- Responsive UI
- DTO-based API Responses

---

# 📸 Application Screenshots

## Login

<p align="center">
<img src="Screenshots/login.png" width="90%">
</p>

---

## Admin Dashboard

<p align="center">
<img src="Screenshots/admin-dashboard.png" width="90%">
</p>

---

## Employees

<p align="center">
<img src="Screenshots/employees.png" width="90%">
</p>

---

## Add Employee

<p align="center">
<img src="Screenshots/add-new-employee.png" width="90%">
</p>

---

## Edit Employee

<p align="center">
<img src="Screenshots/edit-employee.png" width="90%">
</p>

---

## Employee Details

<p align="center">
<img src="Screenshots/employee-details.png" width="90%">
</p>

---

## Employee Dashboard

<p align="center">
<img src="Screenshots/employee-dashboard.png" width="90%">
</p>

---

## Apply Leave

<p align="center">
<img src="Screenshots/apply-leave.png" width="90%">
</p>

---

## Leave Management

<p align="center">
<img src="Screenshots/leave-management.png" width="90%">
</p>

---

# ⚙️ Installation

## Clone Repository

```bash
git clone git@github.com:Abhay-singh-Lodhi/Employee-Management-System.git
```

---

## Backend

```bash
cd Backend
```

Set environment variables

```bash
export DB_URL="jdbc:mysql://localhost:3306/olyv_ems"
export DB_USERNAME="your_username"
export DB_PASSWORD="your_password"
```

Run backend

```bash
sbt run
```

---

## Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

# 🔐 Authentication

Two user roles are supported:

- ADMIN
- EMPLOYEE

Role-based authorization ensures users can only access permitted resources.

---

# 📚 Future Improvements

- JWT Authentication
- Forgot Password
- Email Notifications
- Attendance Management
- Payroll Module
- Docker Deployment
- Redis Caching
- Audit Logs

---

# 👨‍💻 Author

**Abhay Singh Lodhi**

- GitHub: https://github.com/Abhay-singh-Lodhi

---

# ⭐ If you found this project useful, consider giving it a star!
