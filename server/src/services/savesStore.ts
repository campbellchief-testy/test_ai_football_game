import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { SaveGame } from '../types.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const savesDir = path.join(__dirname, '../../data/saves');

async function ensureDir(): Promise<void> {
  await mkdir(savesDir, { recursive: true });
}

function safeName(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function listSaves(): Promise<SaveGame[]> {
  await ensureDir();
  const files = await readdir(savesDir).catch(() => [] as string[]);
  const jsonFiles = files.filter((f) => f.endsWith('.json'));
  const out: SaveGame[] = [];
  for (const f of jsonFiles) {
    try {
      const raw = await readFile(path.join(savesDir, f), 'utf8');
      const data = JSON.parse(raw) as SaveGame;
      if (data?.id && data?.teamId) out.push(data);
    } catch {
      /* skip corrupt */
    }
  }
  return out.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getSave(id: string): Promise<SaveGame | null> {
  await ensureDir();
  const file = path.join(savesDir, `${safeName(id)}.json`);
  try {
    const raw = await readFile(file, 'utf8');
    return JSON.parse(raw) as SaveGame;
  } catch {
    return null;
  }
}

export async function createSave(input: { name: string; teamId: string }): Promise<SaveGame> {
  await ensureDir();
  const id = `save-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const save: SaveGame = {
    id,
    name: input.name.trim() || 'Untitled',
    teamId: input.teamId,
    createdAt: new Date().toISOString(),
  };
  const file = path.join(savesDir, `${safeName(id)}.json`);
  await writeFile(file, JSON.stringify(save, null, 2), 'utf8');
  return save;
}
