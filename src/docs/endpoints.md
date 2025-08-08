# API Endpoints Documentation

## Leads

### Retrieve All Leads
- **URL**: `/api/leads`
- **Method**: `GET`
- **Success Response**:
  - **Code**: 200
  - **Content**: Array of lead objects

### Create a New Lead
- **URL**: `/api/leads`
- **Method**: `POST`
- **Data Params**:
  - `name`: string
  - `email`: string
  - `phone`: string
  - `status`: string
- **Success Response**:
  - **Code**: 201
  - **Content**: Created lead object

### Retrieve a Specific Lead
- **URL**: `/api/leads/{id}`
- **Method**: `GET`
- **URL Params**:
  - `id`: integer
- **Success Response**:
  - **Code**: 200
  - **Content**: Lead object

### Update a Specific Lead
- **URL**: `/api/leads/{id}`
- **Method**: `PUT`
- **URL Params**:
  - `id`: integer
- **Data Params**:
  - `name`: string
  - `email`: string
  - `phone`: string
  - `status`: string
- **Success Response**:
  - **Code**: 200
  - **Content**: Updated lead object

### Delete a Specific Lead
- **URL**: `/api/leads/{id}`
- **Method**: `DELETE`
- **URL Params**:
  - `id`: integer
- **Success Response**:
  - **Code**: 204
  - **Content**: No content