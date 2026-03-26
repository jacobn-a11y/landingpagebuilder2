import { NextResponse } from "next/server";
import { writeFile, mkdir, readFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { v4 as uuid } from "uuid";
import { getSite, saveSite } from "@/lib/store";
import { detectForms } from "@/lib/form-parser";
import type { UploadedFile } from "@/lib/types";

const UPLOADS_DIR = path.join(process.cwd(), "uploads");

const ALLOWED_EXTENSIONS = new Set([
  ".html",
  ".htm",
  ".mhtml",
  ".mht",
  ".css",
  ".js",
  ".json",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".ico",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".otf",
  ".xml",
  ".txt",
  ".webmanifest",
]);

function getMimeType(ext: string): string {
  const map: Record<string, string> = {
    ".html": "text/html",
    ".htm": "text/html",
    ".mhtml": "multipart/related",
    ".mht": "multipart/related",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".eot": "application/vnd.ms-fontobject",
    ".otf": "font/otf",
    ".xml": "application/xml",
    ".txt": "text/plain",
    ".webmanifest": "application/manifest+json",
  };
  return map[ext] || "application/octet-stream";
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const siteId = formData.get("siteId") as string;
  if (!siteId) {
    return NextResponse.json({ error: "siteId is required" }, { status: 400 });
  }

  const site = await getSite(siteId);
  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  const files = formData.getAll("files") as File[];
  if (files.length === 0) {
    return NextResponse.json(
      { error: "No files provided" },
      { status: 400 }
    );
  }

  const siteDir = path.join(UPLOADS_DIR, siteId);
  if (!existsSync(siteDir)) {
    await mkdir(siteDir, { recursive: true });
  }

  const uploaded: UploadedFile[] = [];

  for (const file of files) {
    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      continue; // skip disallowed file types silently
    }

    const fileId = uuid();
    const storedName = `${fileId}${ext}`;
    const storedPath = path.join(siteDir, storedName);

    const bytes = await file.arrayBuffer();
    await writeFile(storedPath, Buffer.from(bytes));

    const uploadedFile: UploadedFile = {
      id: fileId,
      originalName: file.name,
      storedPath: `uploads/${siteId}/${storedName}`,
      mimeType: getMimeType(ext),
      size: file.size,
      uploadedAt: new Date().toISOString(),
    };

    uploaded.push(uploadedFile);
    site.files.push(uploadedFile);

    // Auto-detect forms in HTML files
    if (ext === ".html" || ext === ".htm") {
      const html = await readFile(storedPath, "utf-8");
      const detectedForms = detectForms(html, file.name);
      site.forms.push(...detectedForms);
    }
  }

  site.updatedAt = new Date().toISOString();
  await saveSite(site);

  return NextResponse.json({
    uploaded,
    formsDetected: site.forms.length,
  });
}
