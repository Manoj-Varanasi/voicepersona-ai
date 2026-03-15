# VoicePersona AI

**VoicePersona AI** is a voice-first AI web application where users can change how an AI speaks using different conversation modes and voice styles. The app generates text using **Google Gemini** and converts it into realistic speech using **Murf AI Text-to-Speech**.

## 🌟 Features

* **Clean UI**: Simple glassmorphism style interface built with React.
* **Conversation Modes**: Multiple speaking styles like Interview Mode, Teacher Mode, Sci-Fi Storyteller, Stand-up Comedian, etc.
* **Custom Format Input**: Users can type their own speaking style (example: “Explain like a pirate”).
* **Voice Selection**: Choose different voice types or let the system automatically choose based on the mode.
* **Mode Comparison**: Generate responses in different personas from the same prompt and compare them.
* **Suggested Mode**: If the user does not choose a mode, the system suggests one automatically.
* **Quick Prompts**: Pre-built example prompts for faster testing.

## 🏗 Architecture

The project uses a **React (Vite) frontend** and a **Node.js (Express) backend**.

```text
User Input → Frontend (React UI)
                ↓
            REST API
                ↓
        Backend (Node.js + Express)
                ↓
      promptBuilder creates persona prompt
                ↓
       Google Gemini generates AI text
                ↓
     Murf AI converts text → speech (MP3)
                ↓
           Response returned
                ↓
      Frontend Audio Player plays voice
```

## 🤖 AI & Voice Integration

* **AI Generation (`aiService.js`)**
  Uses the **Google Gemini API** to generate responses based on the selected persona and user prompt.

* **Voice Generation (`murfService.js`)**
  Uses the **Murf AI Text-to-Speech API** to convert the generated text into spoken audio.

This allows the application to act like a **voice-based AI assistant with different personalities**.

## 🚀 Installation

Make sure you have **Node.js** installed.

1. **Setup Backend**

```bash
cd backend
npm install
```

2. **Setup Frontend**

```bash
cd frontend
npm install
```

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
GEMINI_API_KEY=your_gemini_api_key
MURF_API_KEY=your_murf_api_key
```

## 🛠 Running the Project

Run the backend and frontend in two separate terminals.

**Terminal 1 (Backend)**

```bash
cd backend
node server.js
```

Backend runs on:

```text
http://localhost:3001
```

**Terminal 2 (Frontend)**

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Open the frontend in the browser and start testing different voice personas.

## 📚 Tech Stack

* React (Vite)
* Node.js
* Express
* Google Gemini API
* Murf AI Text-to-Speech

## 🎯 Goal of the Project

This project was built as a **learning project to explore AI APIs and voice applications**.
The idea was to experiment with different AI speaking personas and combine text generation with realistic voice output.
