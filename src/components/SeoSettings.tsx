"use client";

import { useState, useRef } from "react";
import type { SeoSettings as SeoSettingsType } from "@/lib/types";

export default function SeoSettings({
  siteId,
  seo,
  onSave,
}: {
  siteId: string;
  seo: SeoSettingsType;
  onSave: (seo: SeoSettingsType) => void;
}) {
  const [local, setLocal] = useState<SeoSettingsType>(seo);
  const [saving, setSaving] = useState(false);
  const schemaFileRef = useRef<HTMLInputElement>(null);
  const faviconFileRef = useRef<HTMLInputElement>(null);

  function update(field: keyof SeoSettingsType, value: string | null) {
    setLocal((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSave() {
    setSaving(true);
    await onSave(local);
    setSaving(false);
  }

  async function uploadFavicon(file: File) {
    const fd = new FormData();
    fd.set("siteId", siteId);
    fd.append("files", file);
    await fetch("/api/upload", { method: "POST", body: fd });
    update("faviconPath", file.name);
  }

  function handleSchemaUpload(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      update("schemaMarkup", reader.result as string);
    };
    reader.readAsText(file);
  }

  return (
    <div className="space-y-8">
      {/* Search engine indexing info */}
      <section>
        <h2 className="text-lg font-semibold mb-4">SEO Settings</h2>
        <p className="text-sm text-gray-500 mb-6">
          Configure page metadata for search engine optimization.
        </p>
      </section>

      {/* Page title & Canonical URL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Page title
          </label>
          <input
            type="text"
            value={local.pageTitle}
            onChange={(e) => update("pageTitle", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Canonical link URL
          </label>
          <input
            type="url"
            value={local.canonicalUrl}
            onChange={(e) => update("canonicalUrl", e.target.value)}
            placeholder="https://example.com/page"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Keywords & Meta description */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Keywords
          </label>
          <input
            type="text"
            value={local.keywords}
            onChange={(e) => update("keywords", e.target.value)}
            placeholder="keyword1, keyword2, keyword3"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Meta description
          </label>
          <div className="relative">
            <textarea
              value={local.metaDescription}
              onChange={(e) => update("metaDescription", e.target.value)}
              maxLength={320}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
            <span className="absolute bottom-2 right-3 text-xs text-gray-400">
              {local.metaDescription.length}/320
            </span>
          </div>
        </div>
      </div>

      {/* Favicon */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Favicon</h3>
        <div className="flex items-center gap-4">
          {local.faviconPath && (
            <span className="text-sm text-gray-600">{local.faviconPath}</span>
          )}
          <button
            onClick={() => faviconFileRef.current?.click()}
            className="text-indigo-600 text-sm font-medium hover:underline"
          >
            UPLOAD
          </button>
          <input
            ref={faviconFileRef}
            type="file"
            accept=".ico,.png,.svg,.jpg,.jpeg,.webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadFavicon(file);
            }}
          />
        </div>
      </div>

      {/* Schema markup */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Schema markup</h3>
        <p className="text-sm text-gray-500 mb-3">
          Upload a JSON-LD schema file or paste your schema markup below.
          Schema markup tells search engines what your content is about.
        </p>
        <div className="flex gap-3 mb-3">
          <button
            onClick={() => schemaFileRef.current?.click()}
            className="border border-indigo-600 text-indigo-600 px-4 py-1.5 rounded text-sm font-medium hover:bg-indigo-50 transition"
          >
            UPLOAD SCHEMA
          </button>
          <input
            ref={schemaFileRef}
            type="file"
            accept=".json,.jsonld"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleSchemaUpload(file);
            }}
          />
        </div>
        <textarea
          value={local.schemaMarkup}
          onChange={(e) => update("schemaMarkup", e.target.value)}
          rows={8}
          placeholder='{"@context": "https://schema.org", ...}'
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        {saving ? "Saving..." : "Save SEO Settings"}
      </button>
    </div>
  );
}
