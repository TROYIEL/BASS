import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI lazily
  const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in environment.');
    }
    return new GoogleGenAI({ apiKey });
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Campus Assistant Route
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getAI();
      const systemInstruction = `You are the official AI Campus Concierge for Bugema Adventist Secondary School (Bugema SS), a premier Seventh-day Adventist co-educational boarding and day secondary school in Uganda (Luweero/Kampala).
You provide polite, inspiring, and accurate responses to students, parents, prospective applicants, and visitors.
Key School Facts:
- Founded: 1948 by the Seventh-day Adventist Church.
- Location: Bugema, Luweero District, 32km from Kampala, Uganda.
- Values: Holistic Christian education (Head, Heart, Hand), Sabbath observance (Friday sunset to Saturday sunset), academic rigor, moral integrity.
- Levels: O-Level (S.1-S.4, UCE) and A-Level (S.5-S.6, UACE Science & Arts).
- UNEB Performance: Over 98% Division 1 & 2 pass rate.
- Facilities: Modern Science Labs, Robotics Hub, Ellen G. White Hostels, Daniel Hostels, Chapel, Sports Complex, Library.
- Contacts: Phone +256 392 700 100, Email: info@bugema-adventist.ac.ug
Keep responses clear, warm, structured, and helpful. Use bullet points where appropriate.`;

      const contents = [];
      if (Array.isArray(history)) {
        for (const h of history) {
          contents.push({ role: h.role, parts: [{ text: h.text }] });
        }
      }
      contents.push({ role: 'user', parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || "Thank you for reaching out to Bugema Adventist Secondary School. Please feel free to ask any further questions!" });
    } catch (err: any) {
      console.error('Chat API Error:', err);
      res.status(500).json({
        reply: "I am currently unable to connect to the campus database. Bugema Adventist Secondary School offers O-Level and A-Level curricula, boarding & day options, and holistic Adventist education. Please call our admissions desk at +256 392 700 100 or email info@bugema-adventist.ac.ug."
      });
    }
  });

  // AI Article & News Draft Generator for Admin CMS
  app.post('/api/admin/generate-article', async (req, res) => {
    try {
      const { topic, category } = req.body;
      if (!topic) {
        return res.status(400).json({ error: 'Topic is required' });
      }

      const ai = getAI();
      const prompt = `Write an official news article for Bugema Adventist Secondary School website.
Topic: "${topic}"
Category: ${category || 'General'}
Return JSON with the following structure:
{
  "title": "A captivating, official headline",
  "excerpt": "A 2-sentence summary of the article",
  "content": "A detailed 3-paragraph news article text with professional tone.",
  "readTime": "3 min read"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Article Generator Error:', err);
      res.status(500).json({
        title: req.body.topic || 'New Announcement',
        excerpt: 'An important update from Bugema Adventist Secondary School administration.',
        content: `Bugema Adventist Secondary School wishes to notify all stakeholders regarding ${req.body.topic}.\n\nOur commitment remains providing quality holistic education and fostering student development across academic, physical, and spiritual spheres.\n\nFor more information, please contact the administration office or check the downloads section.`,
        readTime: '2 min read'
      });
    }
  });

  // Vite development middleware vs production static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bugema Adventist SS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
