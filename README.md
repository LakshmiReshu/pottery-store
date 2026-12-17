# Clay House Pottery Store

A full-stack storefront for a small, offline pottery business.

## Features

- Displays pottery products loaded from the backend API.
- Shows product details and prices.
- Lets customers add products to a shopping bag.
- Accepts customer enquiries and saves them to the database.
- Runs PostgreSQL locally with Docker Compose.

## Technology stack

- **Backend:** Java 25, Spring Boot, Spring Data JPA
- **Database:** PostgreSQL
- **Frontend:** React, TypeScript, Vite
- **Local environment:** Docker Compose

## How the app works

```text
React storefront → Spring Boot REST API → PostgreSQL
```

The product catalog is available at `GET /api/products`. Enquiries are submitted to `POST /api/enquiries`.

## Run locally on Windows

Start each part in a separate terminal.

### 1. Start PostgreSQL

From the project root (`pottery-store`), run:

```powershell
docker compose up -d
```

### 2. Start the backend

Open another terminal and run:

```powershell
cd backend/pottery-api
$env:JAVA_TOOL_OPTIONS="-Duser.timezone=Asia/Kolkata"
.\mvnw.cmd spring-boot:run
```

The API runs at `http://localhost:8080`.

### 3. Start the frontend

Open a third terminal in the project root and run:

```powershell
npm install
npm run dev
```

Open the local address Vite prints, usually `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Check that the backend is running |
| `GET` | `/api/products` | Get the pottery catalog |
| `POST` | `/api/enquiries` | Save a customer enquiry |

## Current scope

This is a learning project that currently runs locally. The shopping bag is held in the browser; checkout and payments are not implemented.