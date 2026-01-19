# TeamBoard

A collaboration hub application built with the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

This project is organized as a monorepo:

- **client/**: Frontend application (React + Vite + Tailwind CSS)
- **server/**: Backend application (Node.js + Express + MongoDB)

### Architecture Decisions

1.  **Monorepo Strategy**: Keeps frontend and backend co-located for easier development synchronization and shared type/utility potential in the future.
2.  **Vite (Frontend)**: Chosen over CRA for faster build times and modern HMR.
3.  **Tailwind CSS**: For utility-first styling, ensuring consistency and speed.
4.  **Express (Backend)**: Standard, flexible Node.js framework.
5.  **Structure**:
    - `src/features` or `src/modules` pattern is recommended for scaling (e.g., grouping components/hooks/services by feature).
    - Currently set up with layer-based separation (`components`, `pages`, `services`) for the foundation.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
    This installs dependencies for both root, client, and server.

2.  **Environment Setup**:
    - Copy `server/.env.example` to `server/.env` and update values.

3.  **Run Development**:
    ```bash
    npm run dev
    ```
    This will start:
    - Frontend at `http://localhost:5173`
    - Backend at `http://localhost:5000`

## Conventions

- **File Naming**: PascalCase for React Components (`Button.jsx`), camelCase for logic (`authService.js`).
- **Commits**: Use conventional commits (e.g., `feat: login page`, `fix: header alignment`).
