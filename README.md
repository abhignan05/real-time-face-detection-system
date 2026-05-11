# Real-Time Face Detection Streaming System

## Overview

A real-time face detection video streaming platform built using React.js, FastAPI, WebSockets, Docker, and PostgreSQL.

The system captures live webcam frames from the frontend, streams them to the backend through WebSockets, performs face detection without using OpenCV, draws ROI bounding boxes around detected faces, stores ROI metadata in PostgreSQL, and streams processed frames back to the frontend in real time.

---

## Features

- Real-time webcam streaming
- WebSocket-based communication
- Face detection using `face_recognition`
- ROI rectangle drawing without OpenCV
- Processed frame rendering
- PostgreSQL ROI storage
- REST API for ROI retrieval
- Dockerized full-stack architecture
- React.js frontend dashboard
- FastAPI backend

---

## Tech Stack

### Frontend
- React.js
- Vite
- WebSockets

### Backend
- FastAPI
- Python
- face_recognition
- Pillow (PIL)

### Database
- PostgreSQL
- SQLAlchemy

### DevOps
- Docker
- Docker Compose

---

## System Architecture

```text
React Frontend
      │
      │ WebSocket Frames
      ▼
FastAPI Backend
 ├── Face Detection
 ├── ROI Processing
 ├── Frame Streaming
 └── PostgreSQL
```

---

## API Endpoints

### WebSocket Stream

```http
/ws/video
```

Streams webcam frames in real time.

---

### ROI Data API

```http
GET /api/roi
```

Returns stored ROI detection data.

---

### Health Check

```http
GET /health
```

Returns backend health status.

---

## Docker Setup

### Run Application

```bash
docker compose up --build
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Backend Setup

Backend runs automatically through Docker.

---

## Database Schema

### ROIData

| Column | Type |
|---|---|
| id | Integer |
| top | Integer |
| right | Integer |
| bottom | Integer |
| left | Integer |
| faces_detected | Integer |
| created_at | DateTime |

---

## Project Structure

```text
real-time-face-detection-system/
│
├── backend/
├── frontend/
├── architecture/
├── screenshots/
├── docker-compose.yml
└── README.md
```

---

## Assignment Requirements Covered

- Real-time video streaming
- Face detection
- ROI generation
- Database persistence
- Dockerized backend
- REST API
- WebSocket communication
- React frontend
- PostgreSQL integration
- No OpenCV usage

---

## AI Usage Declaration

AI tools were used for:
- architectural guidance
- debugging assistance
- API structure refinement
- Docker setup support

All implementation, testing, and integration were manually completed and validated.

---

## Future Improvements

- Multi-face detection
- Face recognition
- Authentication
- Cloud deployment
- Performance optimization
- Analytics dashboard