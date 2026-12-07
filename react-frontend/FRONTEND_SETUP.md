# EcoLife Frontend (Updated)

This frontend includes persistent chat history connected to the existing EcoLife Spring Boot API.

## Requirements
- Node.js and npm
- Spring Boot backend running at `http://localhost:8081`
- Python AI service running at `http://localhost:8000`
- A valid EcoLife user account

## Install and run

Open PowerShell in this folder and run:

```powershell
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Persistent chat features
- Creates a database-backed conversation when the user sends the first message in a new chat.
- Saves follow-up messages to that conversation.
- Loads the signed-in user's conversation list in the sidebar.
- Opens previous conversations and restores their messages.
- Keeps conversations available after refreshing the page.
- Clears local conversation state on logout.

## Backend endpoints used
- `GET /api/auth/me`
- `POST /api/conversations`
- `GET /api/conversations`
- `GET /api/conversations/{conversationId}`
- `POST /api/conversations/{conversationId}/messages`

The frontend uses the existing backend base URL `http://localhost:8081`. If your backend runs at another address, update the fetch URLs in `src/App.jsx`.

## Notes
`node_modules` and `dist` are intentionally excluded. Run `npm install` after extracting the ZIP to install dependencies for your computer.
