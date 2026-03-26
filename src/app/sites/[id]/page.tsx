"use client";

import { useEffect, useState, use } from "react";
import type { Site, FormRoute, FormDestination } from "@/lib/types";
import FileUploader from "@/components/FileUploader";
import SeoSettings from "@/components/SeoSettings";
import FormList from "@/components/FormList";
import FormRouting from "@/components/FormRouting";
import FileList from "@/components/FileList";

export default function SitePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [site, setSite] = useState<Site | null>(null);
  const [tab, setTab] = useState<"files" | "forms" | "seo" | "routing">(
    "files"
  );

  function loadSite() {
    fetch(`/api/sites/${id}`)
      .then((r) => r.json())
      .then(setSite);
  }

  useEffect(() => {
    loadSite();
  }, [id]);

  if (!site) return <div className="p-12 text-gray-400">Loading...</div>;

  async function updateSeo(seo: Site["seo"]) {
    const res = await fetch(`/api/sites/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seo }),
    });
    const updated = await res.json();
    setSite(updated);
  }

  async function updateRoutes(formRoutes: FormRoute[]) {
    const res = await fetch(`/api/sites/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formRoutes }),
    });
    const updated = await res.json();
    setSite(updated);
  }

  const tabs = [
    { key: "files" as const, label: "Files" },
    { key: "forms" as const, label: `Forms (${site.forms.length})` },
    { key: "routing" as const, label: "Form Routing" },
    { key: "seo" as const, label: "SEO" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <a href="/" className="text-gray-400 hover:text-gray-600">
          &larr;
        </a>
        <h1 className="text-2xl font-bold">{site.name}</h1>
      </div>

      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
              tab === t.key
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "files" && (
        <div className="space-y-6">
          <FileUploader siteId={id} onUploaded={loadSite} />
          <FileList files={site.files} />
        </div>
      )}
      {tab === "forms" && <FormList forms={site.forms} />}
      {tab === "routing" && (
        <FormRouting
          forms={site.forms}
          routes={site.formRoutes}
          onSave={updateRoutes}
        />
      )}
      {tab === "seo" && <SeoSettings siteId={id} seo={site.seo} onSave={updateSeo} />}
    </div>
  );
}
