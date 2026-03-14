import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateText(prompt) {

  console.log("Prompt sent to Gemini:", prompt);
  console.log("Gemini key loaded:", process.env.GEMINI_API_KEY);

  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    console.log("Gemini output:", text);

    return text;

  } catch (error) {

    console.error("Gemini API Error:", error);

    return "Gemini could not generate text.";
  }
}