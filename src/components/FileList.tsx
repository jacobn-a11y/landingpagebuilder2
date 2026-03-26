"use client";

import type { UploadedFile } from "@/lib/types";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "🖼";
  if (mimeType === "text/html") return "📄";
  if (mimeType === "text/css") return "🎨";
  if (mimeType === "application/javascript") return "⚡";
  if (mimeType.startsWith("font/")) return "🔤";
  if (mimeType === "image/svg+xml") return "◇";
  return "📎";
}

export default function FileList({ files }: { files: UploadedFile[] }) {
  if (files.length === 0) {
    return <p className="text-gray-400 text-sm">No files uploaded yet.</p>;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left text-gray-500">
          <tr>
            <th className="px-4 py-2 font-medium">File</th>
            <th className="px-4 py-2 font-medium">Type</th>
            <th className="px-4 py-2 font-medium">Size</th>
          </tr>
        </thead>
        <tbody>
          {files.map((f) => (
            <tr key={f.id} className="border-t border-gray-100">
              <td className="px-4 py-2">
                <span className="mr-2">{fileIcon(f.mimeType)}</span>
                {f.originalName}
              </td>
              <td className="px-4 py-2 text-gray-500">{f.mimeType}</td>
              <td className="px-4 py-2 text-gray-500">{formatSize(f.size)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
