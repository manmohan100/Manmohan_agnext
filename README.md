# Task Management System

## Overview

A fullstack Task Management System that allows users to register, log in, and manage their personal tasks. Features include task categorization, prioritization, status tracking, and a dashboard with statistics.

## Tech Stack

- **Frontend**: React (Vite), TailwindCSS, Axios, React Router, React Hook Form
- **Backend**: Node.js, Express, Sequelize, SQLite
- **Database**: SQLite (Zero-config, file-based)

## Setup Instructions

### Backend

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (this will also sync the database):
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

### Frontend

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Features Implemented

- **User Authentication**: Register and Login with JWT.
- **Task Management**: Create, Read, Update, Delete tasks.
- **Task Filtering**: Filter by Status, Priority, and Search by text.
- **Sorting**: Sort by creation date or due date.
- **Dashboard**: View task statistics (Total, Completed, Pending, etc.).
- **Responsive Design**: optimized for mobile and desktop.

## Challenges and Solutions

1. **Database Setup**: simpler SQLite setup was chosen over MongoDB to ensure the project is easy to run without external dependencies. Sequelize provided a good abstraction.
2. **State Management**: Used a simple Context API (`AuthContext`) for user session management instead of Redux, as the application state is relatively simple.

## API Documentation

- **POST /api/auth/register**: Register a new user.
- **POST /api/auth/login**: Login and receive a token.
- **GET /api/tasks**: Get all tasks (supports query params: `status`, `priority`, `search`, `sortBy`).
- **POST /api/tasks**: Create a new task.
- **PUT /api/tasks/:id**: Update a task.
- **DELETE /api/tasks/:id**: Delete a task.
- **GET /api/tasks/stats**: Get task statistics.
