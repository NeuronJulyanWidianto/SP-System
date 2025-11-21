# API Documentation

## Base URL
```
http://localhost:3000
```

## Endpoints

### 1. Health Check

**Endpoint**: `GET /health`

**Description**: Check if the server is running

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-11-21T10:30:00.000Z"
}
```

---

### 2. Create Sanction

**Endpoint**: `POST /api/sanctions`

**Description**: Register a new employee sanction

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "nik": "12345",
  "employeeName": "John Doe",
  "violationYear": 2024,
  "sanctionType": "SP1",
  "warningLetterNumber": "WL-2024-001",
  "violationDescription": "Repeated late attendance without valid reason"
}
```

**Validation Rules**:
- `nik`: Required, string, max 50 chars
- `employeeName`: Required, string, max 200 chars
- `violationYear`: Required, integer, min 2000
- `sanctionType`: Required, one of: NONE, SP1, SP2, SP3
- `warningLetterNumber`: Required, string, unique, max 100 chars
- `violationDescription`: Required, string

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Sanction created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nik": "12345",
    "employeeName": "John Doe",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Repeated late attendance without valid reason",
    "status": "PENDING",
    "createdAt": "2024-11-21T10:30:00.000Z",
    "updatedAt": "2024-11-21T10:30:00.000Z"
  }
}
```

**Error Responses**:

422 Unprocessable Entity (Validation Error):
```json
{
  "success": false,
  "error": {
    "message": "NIK is required, Employee name is required"
  }
}
```

409 Conflict (Duplicate):
```json
{
  "success": false,
  "error": {
    "message": "Warning letter number 'WL-2024-001' already exists"
  }
}
```

---

### 3. Get All Sanctions

**Endpoint**: `GET /api/sanctions`

**Description**: Retrieve all sanctions, ordered by creation date (newest first)

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Sanctions retrieved successfully",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "nik": "12345",
      "employeeName": "John Doe",
      "violationYear": 2024,
      "sanctionType": "SP1",
      "warningLetterNumber": "WL-2024-001",
      "violationDescription": "Repeated late attendance",
      "status": "PENDING",
      "createdAt": "2024-11-21T10:30:00.000Z",
      "updatedAt": "2024-11-21T10:30:00.000Z"
    },
    {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "nik": "67890",
      "employeeName": "Jane Smith",
      "violationYear": 2024,
      "sanctionType": "SP2",
      "warningLetterNumber": "WL-2024-002",
      "violationDescription": "Unprofessional conduct",
      "status": "APPROVED",
      "createdAt": "2024-11-20T09:15:00.000Z",
      "updatedAt": "2024-11-21T08:45:00.000Z"
    }
  ]
}
```

---

### 4. Get Single Sanction

**Endpoint**: `GET /api/sanctions/:id`

**Description**: Retrieve a specific sanction by ID

**URL Parameters**:
- `id`: UUID of the sanction

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Sanction retrieved successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nik": "12345",
    "employeeName": "John Doe",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Repeated late attendance",
    "status": "PENDING",
    "createdAt": "2024-11-21T10:30:00.000Z",
    "updatedAt": "2024-11-21T10:30:00.000Z"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "error": {
    "message": "Sanction with ID '550e8400-e29b-41d4-a716-446655440000' not found"
  }
}
```

---

### 5. Update Sanction Status

**Endpoint**: `PATCH /api/sanctions/:id/status`

**Description**: Approve or reject a sanction

**URL Parameters**:
- `id`: UUID of the sanction

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "status": "APPROVED"
}
```

**Validation Rules**:
- `status`: Required, one of: PENDING, APPROVED, REJECTED

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Sanction status updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nik": "12345",
    "employeeName": "John Doe",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Repeated late attendance",
    "status": "APPROVED",
    "createdAt": "2024-11-21T10:30:00.000Z",
    "updatedAt": "2024-11-21T11:00:00.000Z"
  }
}
```

**Error Responses**:

404 Not Found:
```json
{
  "success": false,
  "error": {
    "message": "Sanction with ID '550e8400-e29b-41d4-a716-446655440000' not found"
  }
}
```

422 Unprocessable Entity:
```json
{
  "success": false,
  "error": {
    "message": "Status must be one of: PENDING, APPROVED, REJECTED"
  }
}
```

---

## Enums

### SanctionType
- `NONE` - No warning letter
- `SP1` - First warning letter (Surat Peringatan 1)
- `SP2` - Second warning letter (Surat Peringatan 2)
- `SP3` - Third warning letter (Surat Peringatan 3)

### SanctionStatus
- `PENDING` - Awaiting approval
- `APPROVED` - Approved by management
- `REJECTED` - Rejected by management

---

## Error Response Format

All errors follow this format:

```json
{
  "success": false,
  "error": {
    "message": "Error message here"
  }
}
```

In development mode, stack traces are included:

```json
{
  "success": false,
  "error": {
    "message": "Error message here",
    "stack": "Error stack trace..."
  }
}
```

---

## HTTP Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `409` - Conflict
- `422` - Unprocessable Entity (Validation Error)
- `500` - Internal Server Error
