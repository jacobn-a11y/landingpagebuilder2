"use client";

import { useEffect, useState } from "react";
import type { Site } from "@/lib/types";

export default function Home() {
  const [sites, setSites] = useState<Site[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/sites")
      .then((r) => r.json())
      .then(setSites)
      .finally(() => setLoading(false));
  }, []);

  async function createSite(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await fetch("/api/sites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName.trim() }),
    });
    const site = await res.json();
    setSites((prev) => [...prev, site]);
    setNewName("");
  }

  async function deleteSite(id: string) {
    await fetch(`/api/sites/${id}`, { method: "DELETE" });
    setSites((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">File Upload & Form Mapper</h1>
      <p className="text-gray-500 mb-8">
        Upload HTML, images, SVGs, JavaScript, and other static files. Forms are
        auto-detected and mapped to a canonical structure for routing.
      </p>

      <form onSubmit={createSite} className="flex gap-3 mb-10">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New site name..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Create Site
        </button>
      </form>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : sites.length === 0 ? (
        <p className="text-gray-400">No sites yet. Create one to get started.</p>
      ) : (
        <div className="space-y-3">
          {sites.map((site) => (
            <div
              key={site.id}
              className="flex items-center justify-between border border-gray-200 rounded-lg px-5 py-4 bg-white"
            >
              <a
                href={`/sites/${site.id}`}
                className="font-medium text-indigo-600 hover:underline"
              >
                {site.name}
              </a>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{site.files.length} files</span>
                <span>{site.forms.length} forms</span>
                <button
                  onClick={() => deleteSite(site.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
