import { NextResponse } from "next/server";
import { getSite } from "@/lib/store";

export async function POST(req: Request) {
  const body = await req.json();
  const { siteId, formId, data } = body;

  if (!siteId || !formId || !data) {
    return NextResponse.json(
      { error: "siteId, formId, and data are required" },
      { status: 400 }
    );
  }

  const site = await getSite(siteId);
  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  const form = site.forms.find((f) => f.id === formId);
  if (!form) {
    return NextResponse.json({ error: "Form not found" }, { status: 404 });
  }

  const route = site.formRoutes.find((r) => r.formId === formId);

  if (!route) {
    // Default: just store the submission locally
    console.log(`[submission] site=${siteId} form=${formId}`, data);
    return NextResponse.json({ status: "stored", data });
  }

  const dest = route.destination;

  if (dest.type === "webhook") {
    try {
      const resp = await fetch(dest.url, {
        method: dest.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return NextResponse.json({
        status: "forwarded",
        webhookStatus: resp.status,
      });
    } catch (err) {
      return NextResponse.json(
        { error: "Webhook delivery failed", detail: String(err) },
        { status: 502 }
      );
    }
  }

  if (dest.type === "email") {
    // In production, integrate with an email service
    console.log(`[email] Would send to ${dest.address}:`, data);
    return NextResponse.json({
      status: "email_queued",
      to: dest.address,
    });
  }

  // type === "store"
  console.log(`[store] ${dest.description}:`, data);
  return NextResponse.json({ status: "stored", data });
}
