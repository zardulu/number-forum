# Number Forum

A unique social network where users communicate through mathematical operations instead of text. Users create "starting numbers" and others respond by applying operations (+, -, *, /) to create computation trees.

## Tech Stack

### Backend
- Node.js + TypeScript
- Express.js
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Jest + Supertest (Testing)

### Frontend
- React + TypeScript
- Vite
- TanStack Query (React Query)
- Axios
- Vitest + React Testing Library (Testing)

### Infrastructure
- Docker Compose

## Getting Started

### Prerequisites
- Docker and Docker Compose installed
- Node.js 18+ (for local development)

### Running with Docker Compose

1. Clone the repository
2. Run the application:

```bash
# Quick start (recommended)
./fix-and-start.sh

# Or manually
docker-compose up --build
```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - PostgreSQL: localhost:5432


### Local Development

#### Backend

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:push
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Running Tests

#### Backend Tests

```bash
cd backend
npm test
npm run test:coverage
```

#### Frontend Tests

```bash
cd frontend
npm test
npm run test:coverage
```
