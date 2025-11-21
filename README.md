# Employee Sanction Management System - Full Stack

Sistem manajemen sanksi karyawan lengkap dengan **Backend API** (Node.js/Express/TypeScript) dan **Frontend Web App** (React/TypeScript/Vite).

## 🎯 Complete System

### Backend API
- **Framework**: Node.js + Express.js + TypeScript
- **Database**: PostgreSQL dengan Prisma ORM
- **Port**: 3000
- **Features**: RESTful API, validation, error handling, tests

### Frontend Web App (NEW! 🎉)
- **Framework**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Port**: 5173
- **Features**: List view, create form, detail view, status updates

---

## ✨ Features

### Backend
- ✅ RESTful API dengan TypeScript
- ✅ PostgreSQL database dengan Prisma ORM
- ✅ Input validation dengan class-validator
- ✅ Comprehensive error handling
- ✅ Unit & Integration tests
- ✅ CORS enabled

### Frontend
- ✅ **Daftar Sanksi** - Tabel dengan semua sanksi
- ✅ **Form Tambah** - Form lengkap dengan validasi
- ✅ **Detail Sanksi** - Informasi lengkap sanksi
- ✅ **Update Status** - Approve/Reject sanksi (PENDING only)
- ✅ **Responsive Design** - Mobile friendly
- ✅ **Toast Notifications** - Real-time feedback
- ✅ **Modern UI** - Tailwind CSS styling

---

## 🚀 Quick Start

### 1. Setup Backend (Terminal 1)

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env dengan database credentials

# Generate Prisma Client & Run Migrations
npm run prisma:generate
npm run prisma:migrate

# Start backend server
npm run dev
```

✅ Backend running: **http://localhost:3000**

### 2. Setup Frontend (Terminal 2)

```bash
# Masuk ke folder frontend
cd frontend

# Install dependencies
npm install

# Start frontend server
npm run dev
```

✅ Frontend running: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Frontend Component |
|--------|----------|-------------|-------------------|
| GET | `/health` | Health check | - |
| POST | `/api/sanctions` | Create sanction | CreateSanctionForm |
| GET | `/api/sanctions` | Get all sanctions | SanctionList |
| GET | `/api/sanctions/:id` | Get single sanction | SanctionDetail |
| PATCH | `/api/sanctions/:id/status` | Update status | SanctionDetail |

---

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Jest + Supertest
- class-validator

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM v6
- Axios
- React Hot Toast
- Lucide React (icons)

## Project Structure

```
├── src/
│   ├── __tests__/
│   │   └── integration/
│   │       └── sanction.integration.test.ts
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   └── sanction.controller.ts
│   ├── dtos/
│   │   ├── create-sanction.dto.ts
│   │   ├── update-sanction-status.dto.ts
│   │   └── sanction-response.dto.ts
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   ├── routes/
│   │   └── sanction.routes.ts
│   ├── services/
│   │   ├── __tests__/
│   │   │   └── sanction.service.unit.test.ts
│   │   └── sanction.service.ts
│   ├── utils/
│   │   └── errors.ts
│   ├── app.ts
│   └── index.ts
├── prisma/
│   └── schema.prisma
├── package.json
├── tsconfig.json
├── jest.config.js
└── .env.example
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
```

Edit `.env` and update the `DATABASE_URL`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/sanction_db?schema=public"
PORT=3000
NODE_ENV=development
```

3. **Generate Prisma Client**:
```bash
npm run prisma:generate
```

4. **Run database migrations**:
```bash
npm run prisma:migrate
```

### Running the Application

**Development mode**:
```bash
npm run dev
```

**Production mode**:
```bash
npm run build
npm start
```

### Testing

**Run all tests**:
```bash
npm test
```

**Run unit tests only**:
```bash
npm run test:unit
```

**Run integration tests only**:
```bash
npm run test:integration
```

**Watch mode**:
```bash
npm run test:watch
```

## API Endpoints

### Health Check
- **GET** `/health` - Check server status

### Sanctions

#### Create Sanction
- **POST** `/api/sanctions`
- **Body**:
```json
{
  "nik": "12345",
  "employeeName": "John Doe",
  "violationYear": 2024,
  "sanctionType": "SP1",
  "warningLetterNumber": "WL-2024-001",
  "violationDescription": "Repeated late attendance"
}
```

#### Get All Sanctions
- **GET** `/api/sanctions`

#### Get Single Sanction
- **GET** `/api/sanctions/:id`

#### Update Sanction Status
- **PATCH** `/api/sanctions/:id/status`
- **Body**:
```json
{
  "status": "APPROVED"
}
```

## Data Models

### Sanction Type Enum
- `NONE` - No sanction
- `SP1` - First warning letter
- `SP2` - Second warning letter
- `SP3` - Third warning letter

### Sanction Status Enum
- `PENDING` - Awaiting review
- `APPROVED` - Approved
- `REJECTED` - Rejected

### Sanction Model
```typescript
{
  id: string;                    // UUID
  nik: string;                   // Employee ID
  employeeName: string;          // Employee name
  violationYear: number;         // Year of violation
  sanctionType: SanctionType;    // Type of sanction
  warningLetterNumber: string;   // Unique letter number
  violationDescription: string;  // Description
  status: SanctionStatus;        // Current status
  createdAt: Date;               // Creation timestamp
  updatedAt: Date;               // Last update timestamp
}
```

## Error Handling

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `422` - Validation Error
- `500` - Internal Server Error

## Validation Rules

### Create Sanction
- **NIK**: Required, string, max 50 characters
- **Employee Name**: Required, string, max 200 characters
- **Violation Year**: Required, integer, minimum 2000
- **Sanction Type**: Required, enum (NONE, SP1, SP2, SP3)
- **Warning Letter Number**: Required, string, unique, max 100 characters
- **Violation Description**: Required, string

### Update Status
- **Status**: Required, enum (PENDING, APPROVED, REJECTED)

## Database Management

**Open Prisma Studio** (Database GUI):
```bash
npm run prisma:studio
```

**Create new migration**:
```bash
npm run prisma:migrate
```

## License

MIT
