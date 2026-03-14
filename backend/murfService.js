import dotenv from "dotenv";
dotenv.config();

const MURF_API_KEY = process.env.MURF_API_KEY;

export async function textToSpeech(text, voiceParams) {

  const voiceMap = {
    "Teacher Mode": "en-US-natalie",
    "Interview Mode": "en-US-terrell",
    "Podcast Host Mode": "en-US-olivia",
    "Story Mode": "en-UK-hazel"
  };

  const voiceId = voiceMap[voiceParams] || "en-US-natalie";

  try {
    const response = await fetch("https://api.murf.ai/v1/speech/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": MURF_API_KEY
      },
      body: JSON.stringify({
        voiceId,
        text,
        format: "mp3"
      })
    });

    const data = await response.json();
    console.log("Murf response:", data);

    return data.audioUrl || data.audioFile || data.url;

  } catch (error) {
    console.error("Murf API Error:", error);
    return null;
  }
}