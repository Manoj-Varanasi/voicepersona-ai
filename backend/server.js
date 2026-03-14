import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import cors from 'cors';
import { buildPrompt } from './promptBuilder.js';
import { generateText } from './aiService.js';
import { textToSpeech } from './murfService.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/generate', async (req, res) => {
  try {
    const { mode, customFormat, userInput, selectedVoice } = req.body;

    // 1. Build the prompt with style instructions
    const promptPackage = buildPrompt(mode, customFormat, userInput);

    // 2. Mock AI generation (Normally OpenAI or Gemini would be called here)
    const generatedResponse = await generateText(promptPackage.promptText);

    // 3. Mock TTS generation (returns base64 audio URI)
    const voiceToUse = selectedVoice || promptPackage.suggestedVoice;
    const audioDataUri = await textToSpeech(generatedResponse, voiceToUse);

    res.json({
      text: generatedResponse,
      audio: audioDataUri,
      suggestedMode: promptPackage.suggestedMode,
      usedVoice: voiceToUse
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
