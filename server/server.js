import express from "express";
import dotenv from "dotenv";

dotenv.config({ path: new URL("./.env", import.meta.url) });
//console.log("ENV KEY loaded?", process.env.OPENAI_API_KEY ? "YES" : "NO"); debugging line

const app = express();

app.use(express.json());

// Allow requests from Live Server (usually 5500)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.post("/chat", async (req, res) => { //this chunk of code defines a route
  try {
    const userMessage = req.body.message;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: userMessage }]
      })
    });

    const data = await response.json();
    console.log("OpenAI status:", response.status);
console.log("OpenAI data:", data);

if (!response.ok) {
  return res.status(response.status).json({ error: "OpenAI request failed", details: data });
}
    console.log("OpenAI status:", response.status);
console.log("OpenAI data:", data);

if (!response.ok) {
  return res.status(response.status).json({ error: "OpenAI request failed", details: data });
}
    const reply = data?.choices?.[0]?.message?.content ?? "No reply.";
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: String(err) });
  }
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
