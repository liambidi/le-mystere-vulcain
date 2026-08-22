import { GoogleGenAI } from "@google/genai";

// Fonction serverless "historien IA".
// Elle tourne sur le serveur Netlify (jamais dans le navigateur du visiteur).
// Elle reçoit {topic, context}, interroge Gemini avec la clé secrète stockée
// côté serveur, puis renvoie uniquement le texte. La clé ne sort JAMAIS d'ici.

// Petit utilitaire pour renvoyer du JSON proprement.
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export default async (req: Request) => {
  // On n'accepte que les envois POST.
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  // La clé est lue dans les variables d'environnement du serveur Netlify.
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return json({ text: "Configuration API manquante côté serveur." });
  }

  try {
    const { topic, context } = await req.json();
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Tu es un historien des sciences expert et passionnant.
      Explique brièvement (maximum 3 phrases) pourquoi ce lien est important dans l'histoire des sciences :

      Concept: "${topic}"
      Contexte: "${context}"

      Adopte un ton pédagogique et captivant.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return json({ text: response.text || "Désolé, je n'ai pas pu récupérer l'information." });
  } catch (error) {
    console.error("Erreur Gemini (insight):", error);
    return json({ text: "Une erreur est survenue lors de la consultation des archives." });
  }
};
