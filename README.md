# VoicePersona AI

**VoicePersona AI** is a voice-first AI application where users can change how an AI speaks using conversation modes and voice styles. The application synthesizes realistic audio responses using Murf AI (Falcon TTS). 

## 🌟 Features
- **Minimal, Clean UI**: Dark theme glassmorphism design for a modern demo experience.
- **Conversation Modes System**: Over 12 distinctive speaking styles (Interview Mode, Sci-Fi Storyteller, Stand-up Comedian, etc.) that alter the AI's persona.
- **Custom Formats**: Users can type custom prompts (e.g., "Explain like a pirate").
- **Voice System**: Selectable voices manually, or auto-selected based on the current context (e.g., Dramatic voice for Story Mode).
- **Mode Comparison**: A specialized feature to generate 3 responses with different personas from a single prompt and listen to them side-by-side.
- **Suggested Modes AI**: Suggests a speaking mode automatically if the user doesn't choose one.
- **Quick Prompts**: One-click prompt examples.

## 🏗 Architecture
The application is split into a **React (Vite) Frontend** and a **Node.js (Express) Backend**.

```text
User Request → [Frontend (React)] 
                  ↓
                (REST API)
                  ↓
             [Backend (Node.js)]
                  ↓ 
       `promptBuilder` configures persona & settings
                  ↓
[Mock AI Service] → returns generated persona text
                  ↓
[Mock Murf TTS] → returns synthesized audio (base64)
                  ↓
              (Response)
                  ↓
User Listens ← [Frontend Player]
```

## 🎙 Murf AI & AI Generation Integration
This project is currently configured with **Mock Services** for demonstration purposes.
- **AI Text (`aiService.js`)**: Normally configured to hit OpenAI or Gemini via HTTP REST. It currently uses simulated delays and returns persona-specific mock data depending on keywords.
- **Murf Integration (`murfService.js`)**: Normally configured to hit the Murf Falcon Text-to-Speech API (`https://api.murf.ai/v1/speech/generate`) to convert text to MP3. It currently returns a silent base64 WAV payload for seamless demonstration and testing without API costs.

## 🚀 Installation

Ensure you have [Node.js](https://nodejs.org/) installed.

1. **Clone & Setup the Backend**
   ```bash
   cd backend
   npm install
   ```

2. **Setup the Frontend**
   ```bash
   cd frontend
   npm install
   ```

## 🛠 How to run locally

To test the application, run both the backend and frontend in separate terminals.

**Terminal 1 (Backend)**:
```bash
cd backend
npm run start # (or) node server.js
# Runs on http://localhost:3001
```

**Terminal 2 (Frontend)**:
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```