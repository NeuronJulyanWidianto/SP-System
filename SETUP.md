# Setup Instructions

## Step-by-Step Guide to Run the Application

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Express.js and TypeScript
- Prisma ORM
- Validation libraries (class-validator, class-transformer)
- Testing frameworks (Jest, Supertest)

### 2. Database Setup

#### Option A: Local PostgreSQL

1. **Install PostgreSQL** (if not already installed):
   - macOS: `brew install postgresql`
   - Ubuntu: `sudo apt-get install postgresql`
   - Windows: Download from [postgresql.org](https://www.postgresql.org/download/)

2. **Start PostgreSQL service**:
   - macOS: `brew services start postgresql`
   - Ubuntu: `sudo service postgresql start`
   - Windows: PostgreSQL service should start automatically

3. **Create database**:
```bash
psql postgres
CREATE DATABASE sanction_db;
\q
```

#### Option B: Docker PostgreSQL

```bash
docker run --name sanction-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=sanction_db \
  -p 5432:5432 \
  -d postgres:14
```

### 3. Configure Environment Variables

1. **Copy the example environment file**:
```bash
cp .env.example .env
```

2. **Edit `.env` file** and update with your database credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/sanction_db?schema=public"
PORT=3000
NODE_ENV=development
```

Replace:
- `username`: Your PostgreSQL username (default: `postgres`)
- `password`: Your PostgreSQL password
- `localhost:5432`: Your PostgreSQL host and port
- `sanction_db`: Your database name

### 4. Generate Prisma Client

```bash
npm run prisma:generate
```

This generates the Prisma Client based on your schema.

### 5. Run Database Migrations

```bash
npm run prisma:migrate
```

When prompted for a migration name, enter something descriptive like: `init`

This will:
- Create the `sanctions` table
- Set up enums for `SanctionType` and `SanctionStatus`
- Apply all schema changes to your database

### 6. Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

You should see:
```
🚀 Server is running on port 3000
📝 Environment: development
🔗 Health check: http://localhost:3000/health
📋 API endpoint: http://localhost:3000/api/sanctions
```

### 7. Test the API

#### Using cURL

**Health Check**:
```bash
curl http://localhost:3000/health
```

**Create a Sanction**:
```bash
curl -X POST http://localhost:3000/api/sanctions \
  -H "Content-Type: application/json" \
  -d '{
    "nik": "12345",
    "employeeName": "John Doe",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Repeated late attendance"
  }'
```

**Get All Sanctions**:
```bash
curl http://localhost:3000/api/sanctions
```

#### Using Postman or Thunder Client

1. Import the endpoints from `API_DOCUMENTATION.md`
2. Set base URL to `http://localhost:3000`
3. Test each endpoint

### 8. Run Tests

**All tests**:
```bash
npm test
```

**Unit tests only**:
```bash
npm run test:unit
```

**Integration tests only**:
```bash
npm run test:integration
```

**Watch mode** (for development):
```bash
npm run test:watch
```

### 9. Database Management

**Open Prisma Studio** (Visual Database Browser):
```bash
npm run prisma:studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View all tables
- Browse data
- Create, update, delete records
- Test queries

### 10. Production Build

```bash
npm run build
npm start
```

## Troubleshooting

### Database Connection Issues

**Error**: `Can't reach database server`

**Solution**:
1. Check if PostgreSQL is running: `pg_isready`
2. Verify connection string in `.env`
3. Check firewall settings
4. Test connection: `psql $DATABASE_URL`

### Prisma Client Not Generated

**Error**: `Cannot find module '@prisma/client'`

**Solution**:
```bash
npm run prisma:generate
```

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
1. Change port in `.env`: `PORT=3001`
2. Or kill the process using port 3000:
   ```bash
   lsof -ti:3000 | xargs kill
   ```

### Migration Issues

**Error**: `Migration failed`

**Solution**:
1. Reset database (⚠️ This deletes all data):
   ```bash
   npx prisma migrate reset
   ```
2. Run migrations again:
   ```bash
   npm run prisma:migrate
   ```

### Test Database

For integration tests, you may want to use a separate test database:

1. Create test database:
```bash
psql postgres
CREATE DATABASE sanction_db_test;
\q
```

2. Create `.env.test`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/sanction_db_test?schema=public"
```

3. Run migrations for test database:
```bash
DATABASE_URL="postgresql://username:password@localhost:5432/sanction_db_test?schema=public" npx prisma migrate deploy
```

## Useful Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm test` | Run all tests with coverage |
| `npm run test:watch` | Run tests in watch mode |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate` | Create and apply migration |
| `npm run prisma:studio` | Open Prisma Studio |

## Next Steps

1. ✅ Test all API endpoints
2. ✅ Review test coverage
3. ✅ Configure production environment
4. ✅ Set up CI/CD pipeline
5. ✅ Add logging (e.g., Winston, Pino)
6. ✅ Add API documentation (e.g., Swagger)
7. ✅ Implement authentication & authorization
8. ✅ Add rate limiting
9. ✅ Set up monitoring (e.g., PM2, New Relic)

## Support

For issues or questions:
1. Check `README.md` for general information
2. Check `API_DOCUMENTATION.md` for API details
3. Review test files for usage examples
