# DriveEase – Vehicle Rental Management System

DriveEase is a full-stack web-based Vehicle Rental Management System developed using React, Node.js, Express.js, PostgreSQL, and Sequelize.

The system provides separate functionality for Customers, Vehicle Managers, and Administrators. Customers can browse and rent vehicles, Vehicle Managers can manage their vehicles and view rental requests, and Administrators can manage users, vehicles, rental requests, and system statistics.

---

# Project Features

## Authentication

- User registration
- User login
- Password hashing using bcrypt
- JWT authentication
- Protected routes
- Role-based authorization
- Duplicate email prevention
- Current-user information through the `/me` endpoint
- Client-side logout by removing the authentication token

---

## Administrator

Administrators have access to system-wide management features.

- Admin dashboard
- View all users
- Delete users
- View all vehicles
- Update any vehicle
- Delete any vehicle
- View all rental requests
- Approve rental requests
- Reject rental requests
- View system statistics

> Admin accounts are protected from deletion according to the application's business logic.

---

## Vehicle Manager

Vehicle Managers are responsible for managing their own vehicles.

- Manager dashboard
- Add vehicles
- Edit vehicles
- Delete vehicles
- Upload vehicle images
- Manage vehicle information
- View rental requests related to their vehicles
- Vehicle Managers cannot approve or reject rental requests

---

## Customer

Customers can use the system to browse and rent vehicles.

- Customer registration
- Customer login
- Customer dashboard
- Browse vehicles
- Search vehicles
- Filter vehicles by brand
- Filter vehicles by category
- Sort vehicles by price
- Pagination
- View vehicle details
- Submit rental requests
- View rental history
- View rental status

---

## Rental Management

- Rental date validation
- Rental request creation
- Pending rental requests
- Administrator approval
- Administrator rejection
- Vehicle availability checking
- Overlapping rental detection
- Double-booking prevention

---

## File Upload

Vehicle Managers can upload vehicle images.

Supported formats:

- JPG
- JPEG
- PNG

Maximum file size:

- 2 MB

Multer is used to process vehicle image uploads.

---

# Technologies Used

## Frontend

- React
- React Router
- Axios
- Tailwind CSS

## Backend

- Node.js
- Express.js

## Database

- PostgreSQL
- Sequelize ORM

## Authentication

- JSON Web Token (JWT)
- bcrypt

## File Upload

- Multer

## Version Control

- Git
- GitHub

---

# Project Architecture

The application follows a full-stack client-server architecture.

```text
Customer / Vehicle Manager / Admin
                |
                v
         React Frontend
             (client)
                |
              Axios
                |
                v
        Express REST API
             (server)
                |
                v
     Authentication Middleware
                |
                v
      Authorization Middleware
                |
                v
           Controllers
                |
                v
            Sequelize
                |
                v
           PostgreSQL
````

### Architecture Description

1. Users interact with the React frontend.
2. Axios sends HTTP requests from the frontend to the Express backend.
3. Express handles the REST API requests.
4. Authentication middleware verifies JWT tokens for protected resources.
5. Authorization middleware checks the user's role.
6. Controllers implement the application business logic.
7. Sequelize communicates with PostgreSQL.
8. PostgreSQL stores users, vehicles, rentals, and related data.

---

# Project Structure

```text
DriveEase/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── VehicleCard.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── customer/
│   │   │   └── manager/
│   │   │
│   │   ├── services/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── rentalRoutes.js
│   │   └── vehicleRoutes.js
│   │
│   ├── uploads/
│   ├── validation/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── docs/
│   ├── Diagrams/
│   ├── Mermaids/
│   └── DriveEase_Project_Report.docx
│
├── screenshots/
│
├── LOGIN-CREDENTIALS.md
├── README.md
└── .gitignore
```

---

# Installation Instructions

## Prerequisites

Make sure the following software is installed:

* Node.js
* npm
* PostgreSQL
* Git

---

# Clone the Repository

Clone the project repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd DriveEase
```

---

# Backend Setup

Open a terminal and move into the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
DB_NAME=driveease
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your_secret_key
```

Replace the values with your local PostgreSQL and authentication configuration.

Start the backend:

```bash
npm start
```

If the project uses a development script:

```bash
npm run dev
```

The Express server should start on the configured port.

By default:

```text
http://localhost:5000
```

The exact port depends on the `PORT` value in the `.env` file.

---

# Frontend Setup

Open another terminal.

Move into the client directory:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The React development server will provide a local URL in the terminal.

For example:

```text
http://localhost:5173
```

Open that URL in a web browser.

---

# Environment Variables

The backend requires environment variables for PostgreSQL database connectivity, server configuration, and JWT authentication.

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
DB_NAME=driveease
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your_secret_key
```

## Environment Variable Description

| Variable      | Description                                       |
| ------------- | ------------------------------------------------- |
| `PORT`        | Port used by the Express backend                  |
| `DB_NAME`     | PostgreSQL database name                          |
| `DB_USER`     | PostgreSQL username                               |
| `DB_PASSWORD` | PostgreSQL password                               |
| `DB_HOST`     | PostgreSQL host                                   |
| `DB_PORT`     | PostgreSQL port                                   |
| `JWT_SECRET`  | Secret key used to sign JWT authentication tokens |

Do not commit real passwords, JWT secrets, or other sensitive credentials to GitHub.

For demonstration purposes, the project includes separate demo login credentials in:

```text
LOGIN-CREDENTIALS.md
```

---

# Database

DriveEase uses PostgreSQL as its relational database and Sequelize as its Object-Relational Mapping (ORM) library.

The main entities are:

* Users
* Vehicles
* Rentals

The basic relationships are:

```text
User
 |
 ├──< Vehicles
 |
 └──< Rentals
        ^
        |
      Vehicle
```

A User can manage multiple Vehicles when the user has the Vehicle Manager role.

A User can create multiple Rentals when the user has the Customer role.

Each Rental is associated with a Vehicle.

Sequelize is used to define models, relationships, validations, and database queries.

The database is synchronized when the Express server starts using Sequelize.

---

# Authentication

DriveEase uses JSON Web Token (JWT) based authentication.

The authentication process is:

```text
User
 |
 v
Login
 |
 v
Express Backend
 |
 v
Find User
 |
 v
Compare Password
 |
 v
Generate JWT
 |
 v
React Frontend
 |
 v
Store Authentication Token
 |
 v
Protected API Request
 |
 v
Authentication Middleware
 |
 v
Role Authorization Middleware
 |
 v
Protected Resource
```

Passwords are hashed using bcrypt before being stored in the database.

## Authentication Middleware

Protected backend routes use authentication middleware to verify the JWT token.

After successful authentication, the authenticated user's information is available through:

```text
req.user
```

The `/me` endpoint uses this middleware to return information about the currently authenticated user.

## Role-Based Authorization

After authentication, role-based authorization controls access to protected resources.

The main roles are:

* Customer
* Vehicle Manager
* Admin

Each role has different permissions.

For example:

* Customers can create rental requests.
* Vehicle Managers can manage their own vehicles.
* Administrators can manage users, vehicles, rentals, and system statistics.

---

# API Overview

The following API documentation is based on the current Express route configuration in `server.js`.

The backend does not use an `/api` prefix.

The main route prefixes are:

* `/admin`
* `/vehicles`
* `/rentals`
* `/`
* `/uploads`

All protected endpoints require a valid JWT authentication token unless otherwise stated.

---

# Authentication API

| Method | Endpoint    | Access             | Description                                        |
| ------ | ----------- | ------------------ | -------------------------------------------------- |
| POST   | `/register` | Public             | Register a new user                                |
| POST   | `/login`    | Public             | Login and receive a JWT token                      |
| GET    | `/me`       | Authenticated User | Get the currently authenticated user's information |

## Register

```text
POST /register
```

Used to create a new user account.

New users registered through the normal registration process are created as customers according to the application's registration logic.

## Login

```text
POST /login
```

Used to authenticate an existing user and receive a JWT token.

## Current User

```text
GET /me
```

Returns information about the currently authenticated user.

This endpoint is protected by the authentication middleware and requires a valid JWT token.

---

# Vehicle API

| Method | Endpoint              | Access          | Description           |
| ------ | --------------------- | --------------- | --------------------- |
| GET    | `/vehicles`           | Public          | Get all vehicles      |
| GET    | `/vehicles/:id`       | Public          | Get vehicle details   |
| GET    | `/vehicles/dashboard` | Vehicle Manager | Get manager dashboard |
| POST   | `/vehicles`           | Vehicle Manager | Create a vehicle      |
| PUT    | `/vehicles/:id`       | Vehicle Manager | Update a vehicle      |
| DELETE | `/vehicles/:id`       | Vehicle Manager | Delete a vehicle      |
| PUT    | `/vehicles/admin/:id` | Admin           | Update any vehicle    |
| DELETE | `/vehicles/admin/:id` | Admin           | Delete any vehicle    |

Vehicle creation and update support image uploads through Multer.

For vehicle creation and update, the image is uploaded using the form field:

```text
image
```

Uploaded files are served through the static `/uploads` route.

For example:

```text
http://localhost:5000/uploads/filename.jpg
```

---

# Rental API

| Method | Endpoint             | Access          | Description                                |
| ------ | -------------------- | --------------- | ------------------------------------------ |
| POST   | `/rentals/`          | Customer        | Submit a rental request                    |
| GET    | `/rentals/dashboard` | Customer        | Get customer dashboard statistics          |
| GET    | `/rentals/`          | Customer        | Get customer's rental history              |
| GET    | `/rentals/manager`   | Vehicle Manager | Get rental requests for manager's vehicles |

---

# Administrator API

| Method | Endpoint                     | Access | Description                    |
| ------ | ---------------------------- | ------ | ------------------------------ |
| GET    | `/admin/users`               | Admin  | Get all users                  |
| DELETE | `/admin/users/:id`           | Admin  | Delete a user                  |
| GET    | `/admin/rentals`             | Admin  | Get all rental requests        |
| PATCH  | `/admin/rentals/:id/approve` | Admin  | Approve a rental request       |
| PATCH  | `/admin/rentals/:id/reject`  | Admin  | Reject a rental request        |
| GET    | `/admin/dashboard`           | Admin  | Get admin dashboard statistics |

---

# API Authorization

Different API endpoints are protected according to the user's role.

## Public

* User registration
* User login
* Vehicle listing
* Vehicle details
* Uploaded vehicle images

## Authenticated User

* Get current user information using `/me`

## Customer

* Customer dashboard
* Create rental request
* View own rental history
* View rental status

## Vehicle Manager

* Manager dashboard
* Create vehicles
* Update own vehicles
* Delete own vehicles
* View rental requests for their vehicles
* Upload vehicle images

Vehicle Managers cannot approve or reject rental requests.

## Administrator

* Admin dashboard
* View all users
* Delete users
* View all rental requests
* Approve rental requests
* Reject rental requests
* Update any vehicle
* Delete any vehicle

---

# Rental Request Flow

The rental request follows this process:

```text
Customer selects vehicle
        |
        v
Select rental dates
        |
        v
Validate rental dates
        |
        v
Check vehicle availability
        |
        v
Check overlapping approved rentals
        |
        v
Create rental request
        |
        v
Pending
        |
        +--------> Approved
        |
        +--------> Rejected
```

Only Administrators can approve or reject rental requests.

Vehicle Managers can view rental requests related to their vehicles but cannot approve or reject them.

---

# Double Booking Prevention

DriveEase checks vehicle availability before creating a rental request.

The system checks whether the requested vehicle already has an approved rental that overlaps with the requested rental dates.

An additional overlap check is performed when an Administrator approves a rental request.

This helps prevent two approved rental requests from using the same vehicle during overlapping periods.

The availability validation therefore works at both the rental-request creation stage and the approval stage.

---

# Search, Filtering and Pagination

Customers can search vehicles using:

* Vehicle name
* Brand
* Model

Vehicles can be filtered by:

* Brand
* Category

Price sorting is available:

* Low to High
* High to Low

Pagination is used to organize vehicle listings and make large vehicle lists easier to browse.

---

# File Upload

Vehicle Managers can upload vehicle images when creating or updating vehicles.

Supported formats:

```text
JPG
JPEG
PNG
```

Maximum file size:

```text
2 MB
```

Multer is used to process uploaded vehicle images.

Uploaded images are stored in the server's:

```text
uploads/
```

directory.

The directory is exposed through the Express static route:

```text
/uploads
```

---

# Validation and Error Handling

The backend validates important user input and uses appropriate HTTP status codes.

Common status codes include:

* `200 OK`
* `201 Created`
* `400 Bad Request`
* `401 Unauthorized`
* `403 Forbidden`
* `404 Not Found`
* `500 Internal Server Error`

Examples of handled errors include:

* Invalid login credentials
* Unauthorized access
* Forbidden role access
* User not found
* Vehicle not found
* Invalid rental dates
* Overlapping rental dates
* Vehicle already booked
* Invalid image type
* File size exceeding the limit
* Duplicate email

---

# Demo Login Credentials

The project contains pre-configured accounts for demonstration and testing.

> Important: These credentials are for development/demo purposes. Do not use these passwords for a production deployment.

## Administrator

```text
Email: admin@gmail.com
Password: 123456
Role: Admin
```

Use this account to test:

* Admin Dashboard
* User management
* Vehicle management
* Rental request management
* Approving rentals
* Rejecting rentals
* System statistics

---

## Vehicle Manager

```text
Email: manager@gmail.com
Password: 123456
Role: Vehicle Manager
```

Use this account to test:

* Manager Dashboard
* Add vehicle
* Edit vehicle
* Delete vehicle
* Upload vehicle images
* View rental requests for managed vehicles

Vehicle Managers cannot approve or reject rental requests.

---

## Existing Customers

The following customer accounts are available for demonstration when they exist in the configured PostgreSQL database.

### Customer 1

```text
Email: youniss@gmail.com
Password: @youniss
Role: Customer
```

### Customer 2

```text
Email: muqtada@gmail.com
Password: @muqtada
Role: Customer
```

Customers can:

* Browse vehicles
* Search vehicles
* Filter vehicles
* View vehicle details
* Submit rental requests
* View rental history
* View rental status

---

# Registering a New Customer

New customers can create an account from the Registration page.

```text
Register
   |
   v
Enter Name / Email / Password
   |
   v
Create Account
   |
   v
Login
```

New users registered through the normal registration process are created as customers according to the application's registration logic.

---

# How to Login After Downloading the Project

After downloading or cloning the project, follow these steps.

## 1. Start PostgreSQL

Make sure PostgreSQL is installed and running.

Create the required database if it does not already exist.

For example:

```text
Database Name: driveease
```

The database name and credentials must match the values configured in the server `.env` file.

## 2. Start the Backend

From the project root:

```bash
cd server
npm install
npm start
```

If the project uses a development script:

```bash
npm run dev
```

The backend should start on:

```text
http://localhost:5000
```

The exact port depends on the `PORT` value in the `.env` file.

## 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The React development server will provide a local URL in the terminal.

For example:

```text
http://localhost:5173
```

## 4. Open the Frontend

Open the URL displayed by Vite in a web browser.

For example:

```text
http://localhost:5173
```

## 5. Open the Login Page

Use one of the demo accounts.

### Administrator

```text
Email: admin@gmail.com
Password: 123456
```

### Vehicle Manager

```text
Email: manager@gmail.com
Password: 123456
```

### Customer 1

```text
Email: youniss@gmail.com
Password: @youniss
```

### Customer 2

```text
Email: muqtada@gmail.com
Password: @muqtada
```

New customers can also register using the Registration page.

> Important: Demo accounts only work if their records exist in the PostgreSQL database used by the application. If someone creates a completely new database, the demo accounts must be inserted or seeded into that database first.

---

# Screenshots

Screenshots of the completed application are stored inside:

```text
screenshots/
```

Recommended screenshots include:

## Authentication

* Login page
* Registration page

## Customer

* Customer dashboard
* Browse vehicles
* Search and filter vehicles
* Vehicle details
* Rental request
* Rental history
* Rental status

## Vehicle Manager

* Manager dashboard
* My Vehicles
* Add Vehicle
* Edit Vehicle
* Rental Requests
* Vehicle image upload

## Administrator

* Admin dashboard
* Users
* Vehicles
* Rental Requests
* Approve rental request
* Reject rental request

Example:

```markdown
![Admin Dashboard](screenshots/admin-dashboard.png)
```

---

# Architectural Diagrams

The project contains architectural and system diagrams inside:

```text
docs/Diagrams/
```

The diagrams include:

1. System Architecture Diagram
2. Client–Server Architecture Diagram
3. Entity Relationship Diagram
4. Database Schema Diagram
5. Use Case Diagram
6. Activity Diagram
7. Login Sequence Diagram
8. Vehicle Rental Request Sequence Diagram
9. CRUD Request Lifecycle Diagram
10. Authentication Flow Diagram
11. React Component Hierarchy
12. Folder Structure Diagram
13. Deployment Diagram

The editable Mermaid/source versions are available inside:

```text
docs/Mermaids/
```

---

# Documentation

The complete project report is available inside:

```text
docs/DriveEase_Project_Report.docx
```

The documentation includes topics such as:

* Project Overview
* Problem Statement
* Objectives
* Functional Requirements
* Non-Functional Requirements
* Technology Stack
* Database Design
* Authentication Flow
* API Design
* Frontend Architecture
* Backend Architecture
* Folder Structure
* Challenges
* Future Improvements
* Conclusion

---

# Future Improvements

Possible future improvements include:

* Online payment integration
* Automatic rental cost calculation
* Email notifications
* SMS notifications
* Vehicle reviews and ratings
* Advanced analytics
* Password reset
* Two-factor authentication
* Cloud image storage
* Online deployment
* Advanced availability calendars
* Improved vehicle availability calendar
* Automated rental notifications
* Production-level logging and monitoring

---

# Security Considerations

For production deployment, the following security improvements should be implemented:

* Use a strong randomly generated JWT secret
* Never commit `.env` files to GitHub
* Use HTTPS
* Use secure password policies
* Configure appropriate CORS restrictions
* Add rate limiting to authentication endpoints
* Validate and sanitize user input
* Restrict uploaded file types and sizes
* Use secure HTTP headers
* Store production credentials securely
* Use environment-specific configuration

The included demo credentials are intended only for development and demonstration purposes.

---

# Author

**Name:** Mohammad Youniss Sarwari

**Project:** DriveEase – Vehicle Rental Management System

**Purpose:** Web Development Internship

---

# License

This project was developed as part of a Web Development Internship to demonstrate practical skills in:

* Frontend development
* Backend API development
* Database management
* Authentication
* Authorization
* RESTful API design
* File uploading
* CRUD operations
* Full-stack application architecture

```
```
