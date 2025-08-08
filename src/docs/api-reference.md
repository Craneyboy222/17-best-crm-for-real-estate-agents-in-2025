# API Reference for Real Estate CRM

## Overview
This API allows you to interact with the Real Estate CRM application programmatically. You can manage leads, contacts, opportunities, and more.

## Authentication
All API requests must include a valid JWT token in the `Authorization` header.

## Error Handling
The API uses standard HTTP status codes to indicate success or failure of requests.
- **200 OK**: The request was successful.
- **201 Created**: A new resource was successfully created.
- **400 Bad Request**: The request was invalid or cannot be otherwise served.
- **401 Unauthorized**: Authentication credentials were missing or incorrect.
- **403 Forbidden**: The request is understood, but it has been refused or access is not allowed.
- **404 Not Found**: The requested resource could not be found.
- **500 Internal Server Error**: An error occurred on the server.

## Logging
All API requests and responses are logged for audit purposes. Sensitive information such as passwords is never logged.

## Endpoints
### Leads
- **GET /api/leads**: Retrieve all leads
- **POST /api/leads**: Create a new lead
- **GET /api/leads/{id}**: Retrieve a specific lead
- **PUT /api/leads/{id}**: Update a specific lead
- **DELETE /api/leads/{id}**: Delete a specific lead

### Contacts
- **GET /api/contacts**: Retrieve all contacts
- **POST /api/contacts**: Create a new contact
- **GET /api/contacts/{id}**: Retrieve a specific contact
- **PUT /api/contacts/{id}**: Update a specific contact
- **DELETE /api/contacts/{id}**: Delete a specific contact

### Opportunities
- **GET /api/opportunities**: Retrieve all opportunities
- **POST /api/opportunities**: Create a new opportunity
- **GET /api/opportunities/{id}**: Retrieve a specific opportunity
- **PUT /api/opportunities/{id}**: Update a specific opportunity
- **DELETE /api/opportunities/{id}**: Delete a specific opportunity

For more detailed information about each endpoint, please refer to the OpenAPI specification.