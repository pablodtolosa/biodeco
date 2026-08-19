import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = process.env.PORT || 3000;

  // Initialize Gemini AI client lazily if key exists
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") return null;
    return new GoogleGenAI({ apiKey });
  };

  // API route for Biodecoding symptom analysis
  app.post("/api/biodecode", async (req, res) => {
    try {
      const { symptom } = req.body;
      if (!symptom) {
        return res.status(400).json({ error: "El síntoma es requerido" });
      }

      const ai = getAiClient();
      if (!ai) {
        // Fallback response if GEMINI_API_KEY is not provided
        return res.json({
          analysis: `**Análisis Biológico e Inconsciente para "${symptom}":**\n\n1. **Órgano / Tejido Impugnado:** Respuesta adaptativa de supervivencia del sistema corporal.\n2. **Conflicto Emocional Raíz:** Vivencia inesperada (DHS) vivida en aislamiento referente a la desvalorización o contrariedad en el entorno personal.\n3. **Sentido Biológico:** Reparación orgánica tras un período de estrés o sobreexigencia sostenida.\n4. **Pregunta de Reflexión Terapéutica:** ¿Qué hecho concreto ocurrió justo antes de la aparición del síntoma que afectó tu paz emocional?`
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Eres Patricia Kowalczuk, terapeuta experta en Biodecodificación y Nueva Medicina Germánica. 
Proporciona un análisis conciso, claro, respetuoso y profesional en español para el siguiente síntoma o diagnóstico expuesto por el usuario: "${symptom}".

Organiza la respuesta exactamente con la siguiente estructura numerada:
1. **Órgano / Tejido Involucrado y Capa Germinativa:**
2. **Conflicto Emocional Inconsciente (Vivencia/DHS):**
3. **Sentido Biológico de Supervivencia:**
4. **Pregunta de Reflexión Terapéutica para la Consulta:**

Mantén un tono empático, riguroso y pedagógico.`,
      });

      return res.json({ analysis: response.text });
    } catch (err: any) {
      console.error("Error in /api/biodecode:", err);
      return res.status(500).json({ error: "Error al procesar la consulta biológica" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // If running compiled CommonJS in 'dist', use __dirname, else fallback to process.cwd()
    const distPath = typeof __dirname !== 'undefined' ? __dirname : path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
