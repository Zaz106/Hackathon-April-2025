# Student Hub Application

A modern web application for students to access courses, assignments, and academic resources in one place. Built with Next.js (frontend) and Spring Boot (backend), containerized with Docker.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Running with Docker Compose](#running-with-docker-compose)
  - [Running the Frontend Separately](#running-the-frontend-separately)
  - [Running the Backend Separately](#running-the-backend-separately)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [AI Chatbot Setup](#ai-chatbot-setup)

## ✨ Features

- **Modern Dashboard**: View your classes, assignments, and announcements
- **Course Management**: Browse and manage enrolled courses
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **AI-Powered Campus Assistant**: Get answers about campus life using Google's Gemini 2.5 Pro model

## 🛠️ Technology Stack

- **Frontend**: Next.js, React, CSS Modules
- **Backend**: Spring Boot, Java
- **Containerization**: Docker, Docker Compose
- **AI Integration**: Google Gemini 2.5 Pro API

## 📝 Prerequisites

Before running the application, make sure you have the following installed:

- [Docker](https://www.docker.com/products/docker-desktop) (for Docker Compose)
- [Node.js](https://nodejs.org/) (v18 or later, for running the frontend separately)
- [Java](https://www.oracle.com/java/technologies/javase-downloads.html) (JDK 18, for running the backend separately)
- [Maven](https://maven.apache.org/download.cgi) (for building the backend separately)
- [Google Gemini API Key](https://ai.google.dev/) (for AI chatbot functionality)

## 🚀 Getting Started

### Running with Docker Compose

The easiest way to run the full application (frontend + backend) is using Docker Compose:

1. Clone this repository
2. Navigate to the project root directory:
   ```bash
   cd "Hackathon Project"
   ```
3. Set the Gemini API key environment variable:
   ```bash
   export GEMINI_API_KEY=your_api_key_here
   # On Windows: 
   # set GEMINI_API_KEY=your_api_key_here
   ```
4. Build and start the containers:
   ```bash
   docker-compose up --build
   ```
5. Access the application:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:8080/api/health](http://localhost:8080/api/health)  

To stop the application:
```bash
docker-compose down
```

### Running the Frontend Separately

If you want to run the frontend separately for development:

1. Navigate to the frontend directory:
   ```bash
   cd "Hackathon Project/frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the frontend at [http://localhost:3000](http://localhost:3000)

### Running the Backend Separately

To run the backend separately:

1. Navigate to the backend directory:
   ```bash
   cd "Hackathon Project/Backend"
   ```
2. Build the project with Maven:
   ```bash
   mvn clean install
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
4. The API will be available at [http://localhost:8080/api](http://localhost:8080/api)

## 📁 Project Structure

```
Student Hub/
├── docker-compose.yml        # Docker Compose configuration
├── frontend/                 # Next.js frontend application
│   ├── Dockerfile            # Frontend Docker configuration
│   ├── src/                  # Source code
│   │   ├── app/              # Next.js app directory
│   │   └── lib/              # Shared utilities and API client
│   └── ...
│
└── Backend/                  # Spring Boot backend application
    ├── Dockerfile            # Backend Docker configuration
    ├── src/                  # Source code
    │   ├── main/java         # Java source files
    │   └── main/resources    # Configuration files
    └── ...
```

## 📡 API Endpoints

The backend provides the following API endpoints:

- `GET /api/health`: Health check endpoint
- `GET /api/student/dashboard`: Get dashboard data (classes, assignments, announcements)
- `GET /api/student/classes`: Get all classes
- `GET /api/student/assignments`: Get all assignments
- `GET /api/student/announcements`: Get all announcements
- `POST /api/chat`: Send messages to the AI chatbot and get responses

## 🤖 AI Chatbot Setup

The application includes an AI-powered chatbot using Google's Gemini 2.5 Pro model. This chatbot is specifically designed to answer questions about campus life at IIE MSA.

### Configuration

1. Obtain a Gemini API key from [Google AI Studio](https://ai.google.dev/)
2. Set the API key as an environment variable:
   ```bash
   export GEMINI_API_KEY=your_api_key_here
   # On Windows: 
   # set GEMINI_API_KEY=your_api_key_here
   ```

### Using the Chatbot

1. Navigate to the Chat tab in the application
2. Ask questions about campus life, courses, facilities, or any IIE MSA related information
3. The AI will provide helpful responses based on the information it has about IIE MSA

### Customization

To customize the chatbot's knowledge or behavior, you can edit the system prompt in:
`Backend/src/main/java/com/example/StudentHub/controller/ChatController.java`

## 👥 Contributing

Feel free to submit issues or pull requests if you have suggestions for improvements.

## 📄 License

This project is licensed under the MIT License.