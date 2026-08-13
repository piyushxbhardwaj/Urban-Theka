// Generates ORIGINAL SYNTHETIC DEMO tracks for Urban Theka.
// Dhol-style percussion + bass synthesized from scratch — no real songs,
// artists, melodies, lyrics, samples, or copyrighted recordings.
//
// Requires ffmpeg on PATH. Regenerate with: node scripts/gen-demo-tracks.mjs
//
// These files exist so shuffle / auto-next / previous / DESI RADIO are
// testable. Replace them with properly licensed music later (see README).

import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const SR = 22050;
const OUT = path.resolve(process.argv[2] ?? '.');
const DUR = 24; // seconds per demo track

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TRACKS = [
  { file: 'public/audio/punjabi/demo-bhangra-01.mp3', title: 'Dhol Groove — Bhangra Demo 01', artist: 'Urban Theka Synth (Demo)', tempo: 122, root: 110, semis: [0, 3, 5, 7], seed: 11 },
  { file: 'public/audio/punjabi/demo-folk-02.mp3', title: 'Folk Field — Demo Loop 02', artist: 'Urban Theka Synth (Demo)', tempo: 96, root: 98, semis: [0, 2, 5, 7], seed: 23 },
  { file: 'public/audio/punjabi/demo-party-03.mp3', title: 'Party Pulse — Demo Groove 03', artist: 'Theka Test Unit (Demo)', tempo: 128, root: 130.81, semis: [0, 3, 5, 8], seed: 37 },
  { file: 'public/audio/punjabi/demo-hiphop-04.mp3', title: 'Street Riff — Hip-Hop Demo 04', artist: 'Theka Test Unit (Demo)', tempo: 140, root: 123.47, semis: [0, 2, 4, 7], seed: 51 },
  { file: 'public/audio/punjabi/demo-love-05.mp3', title: 'Slow Drone — Love Demo 05', artist: 'Synthetic Theka Band (Demo)', tempo: 104, root: 110, semis: [0, 3, 5, 7], seed: 67 },
  { file: 'public/audio/punjabi/demo-classic-06.mp3', title: 'Warm Pulse — Classic Demo 06', artist: 'Synthetic Theka Band (Demo)', tempo: 116, root: 116.54, semis: [0, 2, 5, 7], seed: 79 },
  { file: 'public/audio/haryanvi/demo-dance-01.mp3', title: 'Dance Floor — Haryanvi Demo 01', artist: 'Theka Synth Studio (Demo)', tempo: 124, root: 130.81, semis: [0, 3, 5, 7], seed: 101 },
  { file: 'public/audio/haryanvi/demo-folk-02.mp3', title: 'Field Song — Haryanvi Demo 02', artist: 'Theka Synth Studio (Demo)', tempo: 108, root: 98, semis: [0, 2, 4, 7], seed: 113 },
  { file: 'public/audio/haryanvi/demo-party-03.mp3', title: 'Crowd Cheer — Party Demo 03', artist: 'Synthetic Theka Band (Demo)', tempo: 132, root: 116.54, semis: [0, 3, 5, 8], seed: 127 },
  { file: 'public/audio/haryanvi/demo-classic-04.mp3', title: 'Old Mood — Classic Demo 04', artist: 'Synthetic Theka Band (Demo)', tempo: 120, root: 110, semis: [0, 2, 5, 7], seed: 139 },
  { file: 'public/audio/haryanvi/demo-party-05.mp3', title: 'Dholak Fun — Party Demo 05', artist: 'Urban Theka Synth (Demo)', tempo: 136, root: 123.47, semis: [0, 2, 4, 7], seed: 149 },
  { file: 'public/audio/haryanvi/demo-desi-06.mp3', title: 'Street Beat — Desi Demo 06', artist: 'Urban Theka Synth (Demo)', tempo: 126, root: 146.83, semis: [0, 3, 5, 7], seed: 163 },
];

const META = [
  '-metadata', 'album=Urban Theka - Synthetic Demo',
  '-metadata', 'genre=Synthetic Test Audio',
  '-metadata', 'comment=Original synthetic demo track generated in-project. No copyrighted material.',
  '-metadata', 'year=2026',
];

function synthesize(t) {
  const rng = mulberry32(t.seed);
  const beat = 60 / t.tempo;
  const eighth = beat / 2;
  const n = Math.floor(DUR * SR);
  const out = new Float32Array(n);

  const freqFor = (idx) => t.root * Math.pow(2, t.semis[idx % t.semis.length] / 12);

  for (let i = 0; i < n; i++) {
    const time = i / SR;
    const e = time / eighth;
    const eIdx = Math.floor(e);
    const ePhase = e - eIdx;

    let sample = 0;

    const kickEights = [0, 6, 10, 13];
    if (kickEights.includes(eIdx % 16)) {
      const body = Math.sin(2 * Math.PI * 58 * ePhase * eighth) * Math.exp(-9 * ePhase);
      const click = Math.sin(2 * Math.PI * 160 * ePhase * eighth) * Math.exp(-45 * ePhase) * 0.4;
      sample += body * 0.9 + click;
    }

    const tumEights = [3, 11];
    if (tumEights.includes(eIdx % 16)) {
      const p = 1 + 0.2 * (1 - ePhase);
      sample += Math.sin(2 * Math.PI * 235 * p * ePhase * eighth) * Math.exp(-30 * ePhase) * 0.5;
    }

    const clapEights = [4, 12];
    if (clapEights.includes(eIdx % 16)) {
      sample += (rng() * 2 - 1) * Math.exp(-18 * ePhase) * 0.4;
    }

    if (eIdx % 2 === 0) {
      const accent = eIdx % 4 === 0 ? 1 : 0.55;
      sample += (rng() * 2 - 1) * Math.exp(-70 * ePhase) * 0.22 * accent;
    }

    const beatIdx = Math.floor(e / 2);
    const bPhase = e / 2 - beatIdx;
    if (bPhase < 0.55) {
      const f = freqFor(beatIdx);
      const tri = 2 * Math.abs(2 * ((f * bPhase * beat) % 1)) - 1;
      sample += tri * Math.exp(-5 * bPhase) * 0.34;
    }

    const leadEights = [2, 7, 10, 14];
    if (Math.floor(time / 8) % 2 === 1 && leadEights.includes(eIdx % 16)) {
      const f = freqFor(eIdx) * 2;
      sample += Math.sin(2 * Math.PI * f * ePhase * eighth) * Math.exp(-16 * ePhase) * 0.16;
    }

    out[i] = sample * 0.85;
  }

  const fadeIn = Math.floor(0.05 * SR);
  const fadeOut = Math.floor(1.2 * SR);
  for (let i = 0; i < n; i++) {
    if (i < fadeIn) out[i] *= i / fadeIn;
    if (i > n - fadeOut) out[i] *= (n - i) / fadeOut;
  }

  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(out[i]));
  const scale = peak > 0 ? 0.92 / peak : 1;
  const pcm = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, out[i] * scale));
    pcm.writeInt16LE(Math.round(v * 32767), i * 2);
  }
  return pcm;
}

function encode(target, title, artist, pcm) {
  return new Promise((resolve, reject) => {
    const out = path.join(OUT, target);
    mkdirSync(path.dirname(out), { recursive: true });
    const ff = spawn('ffmpeg', [
      '-y',
      '-f', 's16le',
      '-ar', String(SR),
      '-ac', '1',
      '-i', 'pipe:0',
      '-codec:a', 'libmp3lame',
      '-b:a', '64k',
      '-metadata', `title=${title}`,
      '-metadata', `artist=${artist}`,
      ...META,
      out,
    ]);
    let err = '';
    ff.stderr.on('data', (d) => {
      err += d.toString();
    });
    ff.on('error', reject);
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited ${code}: ${err.slice(-400)}`));
    });
    ff.stdin.write(pcm);
    ff.stdin.end();
  });
}

for (const t of TRACKS) {
  const pcm = synthesize(t);
  await encode(t.file, t.title, t.artist, pcm);
  console.log(`wrote ${t.file}`);
}
console.log('DONE');
