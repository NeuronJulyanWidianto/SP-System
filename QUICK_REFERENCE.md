# Quick Reference Card

## 🚀 Essential Commands

```bash
# Installation
npm install

# Database
npm run prisma:generate          # Generate Prisma Client
npm run prisma:migrate           # Run migrations
npm run prisma:studio            # Open database GUI

# Development
npm run dev                      # Start dev server (hot reload)
npm run build                    # Build for production
npm start                        # Start production server

# Testing
npm test                         # Run all tests + coverage
npm run test:unit               # Unit tests only
npm run test:integration        # Integration tests only
npm run test:watch              # Watch mode
```

## 📍 API Endpoints Cheat Sheet

```bash
# Health Check
GET /health

# Create Sanction
POST /api/sanctions
{
  "nik": "12345",
  "employeeName": "John Doe",
  "violationYear": 2024,
  "sanctionType": "SP1",
  "warningLetterNumber": "WL-2024-001",
  "violationDescription": "Description here"
}

# List All
GET /api/sanctions

# Get One
GET /api/sanctions/:id

# Update Status
PATCH /api/sanctions/:id/status
{
  "status": "APPROVED"
}
```

## 🎯 Validation Quick Reference

### SanctionType Enum
- `NONE`, `SP1`, `SP2`, `SP3`

### SanctionStatus Enum
- `PENDING`, `APPROVED`, `REJECTED`

### Required Fields
- ✅ nik (string, max 50)
- ✅ employeeName (string, max 200)
- ✅ violationYear (int, min 2000)
- ✅ sanctionType (enum)
- ✅ warningLetterNumber (string, unique, max 100)
- ✅ violationDescription (string)

## 🔢 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success (GET, PATCH) |
| 201 | Created (POST) |
| 400 | Bad Request |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 422 | Validation Error |
| 500 | Server Error |

## 📂 File Locations

```
src/
├── services/          # Business logic
├── controllers/       # Request handlers
├── routes/            # API routes
├── dtos/              # Validation schemas
├── middleware/        # Error handling, validation
└── __tests__/         # Tests

prisma/
└── schema.prisma      # Database schema
```

## 🔧 Environment Variables

```env
DATABASE_URL="postgresql://user:pass@localhost:5432/db?schema=public"
PORT=3000
NODE_ENV=development
```

## 🧪 Testing Patterns

```typescript
// Unit Test
describe('Service', () => {
  it('should do something', async () => {
    expect(result).toEqual(expected);
  });
});

// Integration Test
it('should create sanction', async () => {
  const response = await request(app)
    .post('/api/sanctions')
    .send(data)
    .expect(201);
});
```

## 🐛 Common Issues

**Can't connect to DB**: Check DATABASE_URL in .env
**Port in use**: Change PORT in .env or kill process
**Prisma not found**: Run `npm run prisma:generate`
**Migration failed**: Run `npx prisma migrate reset`

## 📞 Quick Links

- Setup: `SETUP.md`
- API Docs: `API_DOCUMENTATION.md`
- Full Summary: `PROJECT_SUMMARY.md`

## 💡 Pro Tips

- Use Prisma Studio for quick DB inspection
- Run tests in watch mode during development
- Check test coverage before commits
- Use cURL or Postman for API testing
- Enable TypeScript strict mode for safety
