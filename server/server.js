/* =========================================================
   MahaGPT — Backend (server.js)
   Node.js + Express server that powers the chat.

   Run:
     cd server
     npm install
     npm start

   The frontend (js/chat.js) calls POST /api/chat
   ========================================================= */

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve the frontend from the parent folder so the whole
// site runs at http://localhost:5000
app.use(express.static(path.join(__dirname, '..')));

/* ---------------------------------------------------------
   POST /api/chat
   Body: { message: string, history: [{role, content}], lang: 'en'|'hi'|'mr' }

   👉 REPLACE the logic below with your actual AI backend:
      - Call your LLM API (OpenAI / Anthropic / Gemini / local model)
      - Or query your RAG pipeline over GR/Acts documents
   --------------------------------------------------------- */
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, lang } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    // ---------- DEMO LOGIC (replace with real AI call) ----------
    const replies = {
      en: `You asked: "${message}". This is a demo response from the MahaGPT backend. Connect your AI model or RAG pipeline here to return real answers grounded in official Government of Maharashtra sources.`,
      hi: `आपने पूछा: "${message}"। यह MahaGPT बैकएंड से एक डेमो उत्तर है। वास्तविक उत्तरों के लिए यहाँ अपना AI मॉडल जोड़ें।`,
      mr: `आपण विचारले: "${message}". हे MahaGPT बॅकएंडकडून डेमो उत्तर आहे. खऱ्या उत्तरांसाठी येथे आपले AI मॉडेल जोडा.`
    };
    const reply = replies[lang] || replies.en;
    // -------------------------------------------------------------

    /* Example: calling an LLM API instead (pseudo-code):

    const response = await fetch('https://api.your-llm.com/v1/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.LLM_API_KEY}`
      },
      body: JSON.stringify({
        model: 'your-model',
        messages: [
          { role: 'system', content: 'You are MahaGPT, an assistant for Government of Maharashtra information. Answer only from official sources. Reply in the same language as the user.' },
          ...(history || []),
          { role: 'user', content: message }
        ]
      })
    });
    const data = await response.json();
    const reply = data.choices[0].message.content;
    */

    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

/* ---------------------------------------------------------
   POST /api/contact — receives contact form submissions
   --------------------------------------------------------- */
app.post('/api/contact', (req, res) => {
  const { name, email, msg } = req.body;
  if (!name || !email || !msg) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  // TODO: save to database or send an email notification
  console.log('New contact submission:', { name, email, msg });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`✅ MahaGPT server running at http://localhost:${PORT}`);
});
