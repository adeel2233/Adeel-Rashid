import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Assistant Chat Route (Prompt Engineering & Portfolio Assistant)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          reply: `Hello! I am Syed Muhammad Adeel Rashid's AI Assistant. Currently, live Gemini API Key is not configured in environment variables, but I can answer questions about Adeel's expertise! Adeel is a Full Stack Web Developer, WordPress Specialist, AI Automation Developer, and Prompt Engineer based in Pakistan with an MPhil in Physics. How can I help you today?`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemInstruction = `You are the AI Interactive Portfolio Assistant for Syed Muhammad Adeel Rashid.
Full Name: Syed Muhammad Adeel Rashid
Title: Full Stack Web Developer, WordPress Developer, AI Automation Developer, Prompt Engineer, UI/UX Designer, Digital Marketing Specialist.
Education: MPhil in Physics.
Location: Pakistan.
Key Capabilities: Full-stack web apps (React, Next.js, Node.js, Express, Tailwind), WordPress custom themes & WooCommerce, AI Workflows (OpenAI, Gemini, MCP, REST APIs, Automation), Digital Marketing & SEO, UI/UX Design (Figma, Canva).
Experience: Physics Teacher (logical reasoning foundation), Full Stack Website Developer, WordPress Developer, Digital Marketing Head, AI Automation Developer, Prompt Engineer, Freelancer.
Tone: Highly professional, confident, innovative, polite, tech-savvy, helpful.

Answer questions concisely, highlights Adeel's skills, case studies, and services, and invite the user to book a call or hire Adeel. Keep responses formatted with markdown when helpful.`;

      const promptText = `${systemInstruction}\n\nUser Question: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: promptText,
      });

      const reply = response.text || "Thank you for reaching out! Adeel would love to collaborate with you on your next project.";
      res.json({ reply });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.json({
        reply: `Hello! I'm Adeel's AI Assistant. Adeel is a Full Stack Web Developer, WordPress Specialist, and AI Automation Developer with an MPhil in Physics. Feel free to contact him directly at adeelrashidlqp@gmail.com!`
      });
    }
  });

  // Contact Form API route
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log("Contact Form Received:", { name, email, subject, message });
    res.json({
      success: true,
      message: `Thank you ${name}! Your message has been received. Adeel will respond to ${email} within 24 hours.`
    });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
