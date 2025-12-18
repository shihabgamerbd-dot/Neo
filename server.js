import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 API KEY এখানেই
const genAI = new GoogleGenerativeAI(AIzaSyC-r3h2tgXfhi5WCPxKXycUq9vfC9CRQkY);

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const result = await model.generateContent(userMessage);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    res.status(500).json({
      reply: "❌ NEO encountered an error."
    });
  }
});

app.listen(3000, () => {
  console.log("✅ NEO backend running on http://localhost:3000");
});
