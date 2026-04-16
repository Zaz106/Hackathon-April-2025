# Student Hub Application

A simplified student portal for IIE MSA with a Next.js frontend and a Spring Boot backend.

![Student Hub Screenshot](./image.png)

## 🚀 What changed

- Removed Tailwind CSS from the Next.js frontend.
- Replaced Tailwind utilities with plain global CSS.
- Removed duplicate frontend-only chat proxy route.
- Fixed build-time course rendering by loading course data on the client.
- Cleaned backend Maven configuration and removed unused Lombok setup.
- Updated Docker Compose to use the backend API URL directly.

## ✨ Features

- Dashboard overview
- Campus map
- Course listing
- Student resources page
- AI chat endpoint via backend

## 🧩 Technology Stack

- Frontend: Next.js, React, plain CSS
- Backend: Spring Boot, Java
- Containerization: Docker, Docker Compose
- AI Integration: Google Gemini API

## 📦 Prerequisites

- Docker Desktop
- Node.js 18+ for frontend development
- Java 21+ for backend development
- Maven for backend build
- Gemini API key for chat functionality

## 🚀 Running the app

### Run full stack with Docker Compose

1. From the project root:
   ```bash
   docker-compose up --build
   ```
2. Open the frontend at:
   - http://localhost:3000
3. Verify the backend health endpoint:
   - http://localhost:8080/api/health

### Run frontend locally

1. Go to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

### Run backend locally

1. Go to the backend folder:
   ```bash
   cd Backend
   ```
2. Build the backend:
   ```bash
   .\mvnw clean package -DskipTests
   ```
3. Run the backend:
   ```bash
   .\mvnw spring-boot:run
   ```

## 🌐 Environment variables

- `GEMINI_API_KEY` — required for the backend chat endpoint
- `NEXT_PUBLIC_API_URL` — frontend backend base URL for Docker Compose

Example Docker Compose environment:

```yaml
services:
  frontend:
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8080

  backend:
    environment:
      - GEMINI_API_KEY=${GEMINI_API_KEY}
```

## 📁 Project structure

```
Hackathon Project/
├── Backend/              # Java Spring Boot backend
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
├── frontend/             # Next.js frontend
│   ├── Dockerfile
│   ├── package.json
│   └── src/
├── docker-compose.yml
└── README.md
```

## 📡 Backend API

- `GET /api/health`
- `GET /api/student/dashboard`
- `GET /api/student/classes`
- `GET /api/student/assignments`
- `GET /api/student/announcements`
- `POST /api/chat`

## 📝 Notes

- The frontend no longer depends on Tailwind CSS.
- The backend now builds cleanly with the current Maven configuration.
- Chat integration requires a configured Gemini API key.
