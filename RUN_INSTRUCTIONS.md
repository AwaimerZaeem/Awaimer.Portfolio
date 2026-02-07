# How to Run Your Full Stack Portfolio

Since Node.js was not available in this environment, I have created all the source code for you. You will need to install Node.js on your machine to run it.

## Prerequisites
1. **Install Node.js**: Download and install the LTS version from [nodejs.org](https://nodejs.org/).
2. **Verify Installation**: Open your terminal (Command Prompt or PowerShell) and run:
   ```bash
   node -v
   npm -v
   ```

## Setup & Run

You need to run the **Backend** and **Frontend** in separate terminals.

### 1. Start the Backend (Server)
This runs the API server on port 3000.

1. Open your terminal.
2. Navigate to the `server` folder:
   ```bash
   cd c:\Users\User\Desktop\FullStack\server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   *You should see "Server running at http://localhost:3000"*

### 2. Start the Frontend (Clinent)
This runs the React application.

1. Open a **new** terminal window.
2. Navigate to the `client` folder:
   ```bash
   cd c:\Users\User\Desktop\FullStack\client
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. It will show a URL (e.g., `http://localhost:5173`). Open that in your browser.

## Features Included
- **Frontend**: React + Vite with a Premium Dark/Glassmorphism design.
- **Backend**: Express server serving an API (`/api/projects`, `/api/contact`).
- **Interaction**: The frontend fetches projects from the backend and submits contact forms to it.
