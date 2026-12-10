// Genere les lectures audio du poeme (niveau "Poeme") avec ElevenLabs.
//
// Pourquoi un script et pas un appel en direct depuis le jeu : le poeme est un
// texte fixe. On paie la generation une seule fois, les MP3 sont ranges dans le
// projet, et aucune cle n'est jamais envoyee au navigateur des apprenants.
//
// VOIX RETENUE (choix de Liam, 2026-12-10) : Marine, voix de la bibliotheque
// ElevenLabs, identifiant Uzw1MMvdK6ceBzGkH2Lq, modele eleven_v4, stabilite 0.45.
// Les 11 MP3 produits avec ces reglages sont dans public/audio/poeme/ : le jeu
// les lit tels quels et n'appelle jamais l'API. Ce script ne sert qu'a les
// refaire, par exemple si le texte du poeme change dans constants.ts.
// Attention : la voix d'une bibliotheque peut etre retiree par son auteur. Les
// MP3 deja generes restent valables, seule une regeneration serait impossible.
//
// Usage :
//   node scripts/generer-voix-poeme.mjs                  (les 11 pages, voix Marine)
//   node scripts/generer-voix-poeme.mjs --pages 3,7      (seulement ces pages)
//   node scripts/generer-voix-poeme.mjs --voix <voice_id> --dossier banc-voix-poeme/essai
//
// La cle est lue dans .env.local (ligne ELEVENLABS_API_KEY=...), jamais affichee.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Dossier racine du projet (le parent du dossier scripts/).
const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// --- 1. Lire les options de la ligne de commande ---
const args = process.argv.slice(2);
const option = (nom) => {
  const i = args.indexOf(nom);
  return i >= 0 ? args[i + 1] : undefined;
};
const VOIX_MARINE = "Uzw1MMvdK6ceBzGkH2Lq";
const voix = option("--voix") ?? VOIX_MARINE;
const dossier = path.resolve(RACINE, option("--dossier") ?? "public/audio/poeme");
const stabilite = Number(option("--stabilite") ?? 0.45); // plus bas = plus de jeu, plus haut = plus regulier

// --- 2. Lire la cle sans l'afficher ---
const env = fs.readFileSync(path.join(RACINE, ".env.local"), "utf8");
const cle = env.match(/^ELEVENLABS_API_KEY=(.+)$/m)?.[1].trim();
if (!cle) throw new Error("ELEVENLABS_API_KEY absente de .env.local");

// --- 3. Recuperer le texte du poeme directement dans constants.ts ---
// Ainsi, si le poeme change, on relance le script sans rien recopier a la main.
const source = fs.readFileSync(path.join(RACINE, "constants.ts"), "utf8");
const bloc = source.slice(
  source.indexOf("export const LEVEL_3_PAGES"),
  source.indexOf("export const LEVEL_4_VIDEO_URL")
);
const pagesBrutes = [...bloc.matchAll(/`([^`]*)`/g)].map((m) => m[1]);
// On retire le balisage {{numero|texte}} pour ne garder que le texte lu.
const pages = pagesBrutes.map((p) => p.replace(/{{(\d+)\|([^}]+)}}/g, "$2"));

// --- 4. Preparer le texte pour la voix ---
// Une balise de jeu en tete (conteur complice), une virgule en fin de vers
// pour que la voix respire, un point final pour qu'elle conclue.
const preparer = (texte, numero) => {
  const vers = texte.split("\n").map((v) => v.trim()).filter(Boolean);
  const corps = vers
    .map((v, i) => (i < vers.length - 1 ? v.replace(/[,.…]*$/, ",") : v.replace(/[,.]*$/, v.endsWith("…") ? "" : ".")))
    .join("\n");
  // La derniere page conclut le poeme : ton plus pose, satisfait.
  const balise = numero === pages.length ? "[warmly]" : "[mischievously]";
  return `${balise} ${corps}`;
};

// --- 5. Appeler l'API et enregistrer chaque MP3 ---
const genererPage = async (numero) => {
  const texte = preparer(pages[numero - 1], numero);
  const reponse = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voix}?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: { "xi-api-key": cle, "Content-Type": "application/json" },
      body: JSON.stringify({
        text: texte,
        model_id: "eleven_v4",
        language_code: "fr",
        voice_settings: { stability: stabilite },
      }),
    }
  );
  if (!reponse.ok) {
    throw new Error(`Page ${numero} : erreur ${reponse.status} ${(await reponse.text()).slice(0, 300)}`);
  }
  const fichier = path.join(dossier, `page-${String(numero).padStart(2, "0")}.mp3`);
  fs.writeFileSync(fichier, Buffer.from(await reponse.arrayBuffer()));
  console.log(`Page ${numero} : ${texte.length} caracteres envoyes -> ${path.relative(RACINE, fichier)}`);
};

const liste = option("--pages")
  ? option("--pages").split(",").map(Number)
  : pages.map((_, i) => i + 1);

fs.mkdirSync(dossier, { recursive: true });
for (const numero of liste) await genererPage(numero);
