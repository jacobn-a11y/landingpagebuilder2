import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import type { Site } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const SITES_FILE = path.join(DATA_DIR, "sites.json");

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

export async function getAllSites(): Promise<Site[]> {
  await ensureDataDir();
  if (!existsSync(SITES_FILE)) return [];
  const raw = await readFile(SITES_FILE, "utf-8");
  return JSON.parse(raw);
}

export async function getSite(id: string): Promise<Site | null> {
  const sites = await getAllSites();
  return sites.find((s) => s.id === id) ?? null;
}

export async function saveSite(site: Site): Promise<void> {
  await ensureDataDir();
  const sites = await getAllSites();
  const idx = sites.findIndex((s) => s.id === site.id);
  if (idx >= 0) {
    sites[idx] = site;
  } else {
    sites.push(site);
  }
  await writeFile(SITES_FILE, JSON.stringify(sites, null, 2));
}

export async function deleteSite(id: string): Promise<void> {
  await ensureDataDir();
  const sites = await getAllSites();
  const filtered = sites.filter((s) => s.id !== id);
  await writeFile(SITES_FILE, JSON.stringify(filtered, null, 2));
}
