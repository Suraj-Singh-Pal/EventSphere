# EventSphere

A public Event Management Platform built using React, Java Spring Boot and MySQL, designed to simplify event discovery, ticket booking and event management.

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control
- Admin, Organizer and Attendee roles

### Event Management
- Create, update and manage events
- Event publishing and cancellation
- Event status management
- Public event discovery
- Event search
- Event activity logs

### Ticket & Booking Management
- Multiple ticket types per event
- Free and paid ticket types
- Booking management
- Booking reference generation
- Booking cancellation
- Booking expiration handling
- Digital ticket generation
- QR-based ticket verification
- Event check-in management

### Payments & Refunds
- Payment processing workflow
- Payment status tracking
- Refund request management
- Refund processing status tracking
- Coupon-based discounts
- Percentage and fixed discounts

### Additional Features
- Event favorites
- Event reviews and ratings
- Event Q&A
- User notifications
- Waitlist management
- Waitlist offer expiration
- Organizer attendee management
- Attendee CSV export
- Event analytics
- Scheduled event reminders
- Booking activity tracking

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- tailwinds CSS

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs

### Database
- MySQL

### Development Tools
- Git
- GitHub
- VS Code
- Postman
- Swagger / OpenAPI
- Maven

## Project Structure

- `frontend/` - React frontend
- `backend/` - Spring Boot backend
- `database/` - Database documentation and scripts
- `docs/` - Project documentation

## Backend Setup

### Prerequisites

- Java 25
- Maven
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Suraj-Singh-Pal/EventSphere.git
cd EventSphere
```

### 2. Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE eventsphere_db;
```

### 3. Configure Database Connection

Configure your MySQL credentials in the backend application configuration file.

### 4. Run the Backend

Navigate to the backend directory:

```bash
cd backend
```

Run the application:

```bash
mvn spring-boot:run
```

The backend server runs on:

`http://localhost:8080`

## API Documentation

Swagger UI:

`http://localhost:8080/swagger-ui/index.html`

Swagger can be used to explore and test the backend REST APIs.

## Database

Database: MySQL

The database contains entities for:

- Users
- Events
- Ticket Types
- Bookings
- Payments
- Digital Tickets
- Coupons
- Refunds
- Favorites
- Notifications
- Reviews
- Event Questions
- Event Activity Logs
- Waitlist Entries

## Project Status

Backend development and documentation in progress.

## Team

5 Members

## Project Type

B.Tech Computer Science and Engineering Final-Year Project
