import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());





// Initialize Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/explain", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Explain the following text in less than 50 words simple language.



Text:
${text}
      `
    });

    res.json({
      explanation: response.text
    });
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({
      error: "Failed to generate explanation"
    });
  }
});



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`AI backend running on http://localhost:${PORT}`);
});
