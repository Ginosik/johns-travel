import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { loadEnvFile } from "node:process";
import { parseArgs } from "node:util";
import { getMaluzinhaAudioPath, maluzinha } from "../src/data/maluzinha.js";

const { values: options } = parseArgs({ options: {
  env: { type: "string", default: ".env" },
  clip: { type: "string" },
  replace: { type: "boolean" },
  "dry-run": { type: "boolean" }
} });

if (existsSync(options.env)) loadEnvFile(options.env);

const apiKey = process.env.ELEVENLABS_API_KEY;
const modelId = process.env.ELEVENLABS_MALUZINHA_MODEL_ID || "eleven_v4";
const voiceIds = {
  maluzinha: process.env.ELEVENLABS_VOICE_MALUZINHA || "dvbL7qkNGZY1IqPGZAjM", // Elowen
  teacher: process.env.ELEVENLABS_VOICE_MALUZINHA_TEACHER || "OZ0L6eISlOejga3XjDFt" // Talia
};

const jobs = maluzinha.lessons.flatMap((lesson) => [
  ...lesson.dialogue.map((line) => ({ id: line.id, speaker: line.speaker, text: line.yo })),
  ...lesson.phrases.map((phrase) => ({ id: phrase.id, speaker: "teacher", text: phrase.yoruba }))
].map((job) => ({ ...job, filePath: join("public", getMaluzinhaAudioPath(lesson.id, job.id)) })));
const selectedJobs = jobs.filter((job) => !options.clip || job.id === options.clip);

if (!selectedJobs.length) throw new Error(`No Maluzinha clip matched "${options.clip}".`);
if (!options["dry-run"] && !apiKey) throw new Error("Set ELEVENLABS_API_KEY in the local .env file.");

async function generateClip(job) {
  const voiceId = encodeURIComponent(voiceIds[job.speaker]);
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ text: job.text, model_id: modelId, language_code: "yo" }),
    signal: AbortSignal.timeout(60_000)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const status = error?.detail?.status;
    const code = typeof status === "string" && /^[a-z_]{1,64}$/.test(status) ? `: ${status}` : "";
    throw new Error(`ElevenLabs returned HTTP ${response.status}${code}.`);
  }

  const audio = Buffer.from(await response.arrayBuffer());
  if (!response.headers.get("content-type")?.startsWith("audio/") || !audio.length) {
    throw new Error("ElevenLabs did not return an audio file.");
  }

  await mkdir(dirname(job.filePath), { recursive: true });
  const temporaryPath = `${job.filePath}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporaryPath, audio);
    await rename(temporaryPath, job.filePath);
  } finally {
    await rm(temporaryPath, { force: true });
  }
}

try {
  for (const job of selectedJobs) {
    if (options["dry-run"]) {
      console.log(`[${modelId}, yo] ${job.speaker}: ${job.text} -> ${job.filePath}`);
    } else if (!options.replace && existsSync(job.filePath)) {
      console.log(`Already generated: ${job.filePath}`);
    } else {
      await generateClip(job);
      console.log(`Generated: ${job.filePath}`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
