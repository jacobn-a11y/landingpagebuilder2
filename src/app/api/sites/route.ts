import { NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { getAllSites, saveSite } from "@/lib/store";
import type { Site } from "@/lib/types";

export async function GET() {
  const sites = await getAllSites();
  return NextResponse.json(sites);
}

export async function POST(req: Request) {
  const body = await req.json();
  const name = body.name?.trim();
  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const site: Site = {
    id: uuid(),
    name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    files: [],
    seo: {
      pageTitle: "",
      canonicalUrl: "",
      keywords: "",
      metaDescription: "",
      faviconPath: null,
      schemaMarkup: "",
    },
    forms: [],
    formRoutes: [],
  };

  await saveSite(site);
  return NextResponse.json(site, { status: 201 });
}
