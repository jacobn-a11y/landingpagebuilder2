import { NextResponse } from "next/server";
import { getSite, saveSite, deleteSite } from "@/lib/store";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const site = await getSite(id);
  if (!site) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(site);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const site = await getSite(id);
  if (!site) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json();

  if (body.seo) {
    site.seo = { ...site.seo, ...body.seo };
  }
  if (body.formRoutes) {
    site.formRoutes = body.formRoutes;
  }
  if (body.name) {
    site.name = body.name;
  }

  site.updatedAt = new Date().toISOString();
  await saveSite(site);
  return NextResponse.json(site);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await deleteSite(id);
  return NextResponse.json({ ok: true });
}
