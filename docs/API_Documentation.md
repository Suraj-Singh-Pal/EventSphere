# EventSphere API Documentation

## 1. Introduction

EventSphere provides REST APIs for event discovery, event management, user authentication, bookings, payments, digital tickets and other event-related operations.

The backend is developed using Java and Spring Boot.

## 2. API Base URL

Development Base URL:

`http://localhost:8080`

## 3. API Documentation Tool

API documentation and interactive API testing are available through Swagger UI.

Swagger URL:

`http://localhost:8080/swagger-ui/index.html`

## 4. Authentication

EventSphere uses JWT-based authentication.

Authenticated endpoints require appropriate authorization credentials. Access permissions depend on the user's role.

Roles include:

- ADMIN
- ORGANIZER
- ATTENDEE

## 5. API Modules

The backend API is organized into the following functional modules:

| Module | Description |
|---|---|
| Authentication | User registration, login and authentication |
| Events | Event discovery and event management |
| Ticket Types | Event ticket types and ticket inventory |
| Bookings | Ticket booking and booking management |
| Payments | Payment workflow and payment status |
| Digital Tickets | Digital tickets and ticket verification |
| Coupons | Coupon validation and discount application |
| Refunds | Refund requests and refund management |
| Favorites | Saved events management |
| Notifications | User notification management |
| Reviews | Event ratings and reviews |
| Event Questions | Event-related questions and answers |
| Waitlist | Waitlist management |
| Organizer | Organizer event and attendee management |
| Activity Logs | Event and booking activity tracking |
| Analytics | Event and organizer statistics |

## 6. API Request and Response

The APIs use HTTP methods and JSON-formatted request and response data where applicable.

Common HTTP methods:

- GET – Retrieve data
- POST – Create a resource or perform an operation
- PUT – Update a resource
- PATCH – Partially update a resource where supported
- DELETE – Delete a resource where supported

## 7. HTTP Status Codes

Common HTTP status codes used in REST APIs:

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## 8. API Testing

APIs can be explored and tested using Swagger UI.

Swagger provides:

- API endpoint listing
- Request parameter information
- Request body schemas
- Response information
- Interactive API testing

## 9. API Reference

For complete endpoint details, request schemas, response schemas and authentication requirements, refer to the EventSphere Swagger UI.

`http://localhost:8080/swagger-ui/index.html`
