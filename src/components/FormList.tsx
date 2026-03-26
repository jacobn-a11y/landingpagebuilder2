"use client";

import type { DetectedForm } from "@/lib/types";

export default function FormList({ forms }: { forms: DetectedForm[] }) {
  if (forms.length === 0) {
    return (
      <p className="text-gray-400 text-sm">
        No forms detected. Upload HTML files containing forms to auto-detect
        them.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {forms.map((form) => (
        <div
          key={form.id}
          className="bg-white border border-gray-200 rounded-lg p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">
              Form #{form.formIndex + 1} from{" "}
              <span className="text-indigo-600">{form.sourceFile}</span>
            </h3>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {form.method} {form.action || "(no action)"}
            </span>
          </div>

          <table className="w-full text-sm">
            <thead className="text-left text-gray-500">
              <tr>
                <th className="pb-2 font-medium">Field Name</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium">Label</th>
                <th className="pb-2 font-medium">Required</th>
              </tr>
            </thead>
            <tbody>
              {form.fields.map((field, i) => (
                <tr key={i} className="border-t border-gray-100">
                  <td className="py-2 font-mono text-xs">{field.name}</td>
                  <td className="py-2">
                    <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs">
                      {field.type}
                    </span>
                  </td>
                  <td className="py-2 text-gray-600">
                    {field.label || "—"}
                  </td>
                  <td className="py-2">{field.required ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xs text-gray-400 mt-3">Form ID: {form.id}</p>
        </div>
      ))}
    </div>
  );
}
