"use client";

import { useRef, useState } from "react";

export default function FileUploader({
  siteId,
  onUploaded,
}: {
  siteId: string;
  onUploaded: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  async function uploadFiles(files: FileList | File[]) {
    setUploading(true);
    const fd = new FormData();
    fd.set("siteId", siteId);
    for (const f of files) {
      fd.append("files", f);
    }
    await fetch("/api/upload", { method: "POST", body: fd });
    setUploading(false);
    onUploaded();
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      uploadFiles(e.dataTransfer.files);
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      className={`border-2 border-dashed rounded-xl p-10 text-center transition ${
        dragOver
          ? "border-indigo-500 bg-indigo-50"
          : "border-gray-300 bg-white"
      }`}
    >
      <p className="text-gray-600 mb-3">
        {uploading
          ? "Uploading..."
          : "Drag & drop files here, or click to browse"}
      </p>
      <p className="text-xs text-gray-400 mb-4">
        HTML, MHTML, CSS, JS, SVG, images, fonts, and other static assets
      </p>
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        Choose Files
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            uploadFiles(e.target.files);
          }
        }}
      />
    </div>
  );
}
