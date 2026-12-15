import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'audio');

const TRACKS = [
  {
    file: 'menu.mp3',
    title: '《墨卷山河》主界面 / 天下大势选关曲',
    prompt: 'Cinematic East Asian historical strategy game main menu theme blending traditional Chinese and Japanese ancient instruments, seamless loop, 82 BPM, D minor pentatonic shifting subtly with Japanese In-sen scale. Delicate Guzheng arpeggios and warm Erhu lead melody intertwined with breathy Shakuhachi flute and crisp Koto plucks, underpinned by distant deep Taiko and Tanggu war drums, subtle bowed string drones, atmospheric ink-wash painting mood, noble and contemplative, studio-grade acoustic recording, no vocals.',
  },
  {
    file: 'battle.mp3',
    title: '《金戈和鸣》常规战斗曲',
    prompt: 'Energetic Sino-Japanese historical tower defense battle music, seamless loop, 124 BPM, driving heroic rhythm. Fast rhythmic Shamisen and Pipa ostinato locking in with thunderous Taiko drums, Chinese Tanggu war drums, and wooden clappers (Hyoshigi). Soaring Erhu and Shinobue flute trading heroic melodic phrases over Koto and Guzheng counter-rhythms, crisp bronze gong accents on bar transitions, Three Kingdoms meets Sengoku battlefield atmosphere, high clarity, punchy mix, no vocals.',
  },
  {
    file: 'boss.mp3',
    title: '《鬼神降临》Boss 决战曲',
    prompt: 'Epic dark Sino-Japanese boss battle soundtrack for a Three Kingdoms and Sengoku warlord showdown, seamless loop, 142 BPM, intense and dramatic. Relentless layered Taiko war drums and Chinese percussion, aggressive rapid-fire Tsugaru Shamisen and Pipa tremolos, piercing Suona and Shakuhachi battle calls, dramatic Erhu and orchestral low-brass swells, sharp bronze cymbal and bell hits, fierce climactic tension, crisp modern game soundtrack production, no vocals.',
  },
];

function extractBase64Audio(data) {
  if (data?.output_audio?.data) return data.output_audio.data;
  if (Array.isArray(data?.outputs)) {
    for (const out of data.outputs) {
      if (out?.type === 'audio' && out?.data) return out.data;
    }
  }
  if (Array.isArray(data?.steps)) {
    for (const step of data.steps) {
      const contents = step?.content;
      if (!Array.isArray(contents)) continue;
      for (const part of contents) {
        if (part?.type === 'audio' && part?.data) return part.data;
      }
    }
  }
  return null;
}

async function generateTrack(apiKey, track) {
  console.log(`Generating ${track.file} (${track.title}) via lyria-3.5...`);
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      model: 'lyria-3.5',
      input: track.prompt,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const b64 = extractBase64Audio(data);
  if (!b64) {
    throw new Error(`No audio block in response for ${track.file}: ${JSON.stringify(data).slice(0, 400)}`);
  }

  const outPath = path.join(OUT_DIR, track.file);
  fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
  console.log(`  ✓ Saved ${outPath}`);
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY environment variable is not set.');
    console.error('Set it in PowerShell first, e.g.:');
    console.error('  $env:GEMINI_API_KEY = "YOUR_API_KEY"');
    console.error('  node scripts/generate-music.mjs');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const track of TRACKS) {
    await generateTrack(apiKey, track);
  }
  console.log('All Sino-Japanese tracks generated successfully!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
