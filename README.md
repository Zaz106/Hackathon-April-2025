![Student Hub's campus map](.github/assets/banner.jpg)

# Student Hub

A student portal for IIE MSA with a 3D campus map, study resources and an AI assistant that answers questions about campus life.

Built by a team of three at our April 2025 campus hackathon. **We came 2nd.**

![Searching for rooms on the 3D campus map](.github/assets/demo.webp)

## What it does

- **3D campus map:** search for a room number and the camera takes you there. Built with Three.js.
- **Campus Companion:** a chat assistant powered by Google Gemini, reached through the backend so the key never touches the browser.
- **Resources:** modules, lecturers and study material in one place.

The campus, modules and events are sample data made for the hackathon.

## Built with

Next.js, React, Three.js and Chart.js on the front. Java 21 and Spring Boot behind it.

## Run it

With Docker:

```bash
docker compose up --build
```

Or in two terminals, with Java 21, Maven and Node 20 or newer:

```bash
cd Backend && mvn spring-boot:run
```

```bash
cd frontend && npm install && npm run dev
```

Open [localhost:3000](http://localhost:3000). Everything except the chat works without a key. To turn the chat on, set `GEMINI_API_KEY` before starting the backend.
