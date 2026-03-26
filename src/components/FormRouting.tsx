"use client";

import { useState } from "react";
import type { DetectedForm, FormRoute, FormDestination } from "@/lib/types";

export default function FormRouting({
  forms,
  routes,
  onSave,
}: {
  forms: DetectedForm[];
  routes: FormRoute[];
  onSave: (routes: FormRoute[]) => void;
}) {
  const [localRoutes, setLocalRoutes] = useState<FormRoute[]>(routes);
  const [saving, setSaving] = useState(false);

  function getRoute(formId: string): FormRoute | undefined {
    return localRoutes.find((r) => r.formId === formId);
  }

  function setRoute(formId: string, destination: FormDestination) {
    setLocalRoutes((prev) => {
      const filtered = prev.filter((r) => r.formId !== formId);
      return [...filtered, { formId, destination }];
    });
  }

  function removeRoute(formId: string) {
    setLocalRoutes((prev) => prev.filter((r) => r.formId !== formId));
  }

  async function handleSave() {
    setSaving(true);
    await onSave(localRoutes);
    setSaving(false);
  }

  if (forms.length === 0) {
    return (
      <p className="text-gray-400 text-sm">
        No forms to configure routing for. Upload HTML files with forms first.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {forms.map((form) => {
        const route = getRoute(form.id);
        return (
          <RouteConfig
            key={form.id}
            form={form}
            route={route}
            onChange={(dest) => setRoute(form.id, dest)}
            onRemove={() => removeRoute(form.id)}
          />
        );
      })}

      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        {saving ? "Saving..." : "Save Routing Configuration"}
      </button>
    </div>
  );
}

function RouteConfig({
  form,
  route,
  onChange,
  onRemove,
}: {
  form: DetectedForm;
  route: FormRoute | undefined;
  onChange: (dest: FormDestination) => void;
  onRemove: () => void;
}) {
  const destType = route?.destination.type || "none";

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h3 className="font-semibold mb-1">
        Form #{form.formIndex + 1} from{" "}
        <span className="text-indigo-600">{form.sourceFile}</span>
      </h3>
      <p className="text-xs text-gray-400 mb-4">
        {form.fields.length} fields &middot; {form.method}{" "}
        {form.action || "(no action)"}
      </p>

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Route submissions to:
          </label>
          <select
            value={destType}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "none") {
                onRemove();
              } else if (val === "webhook") {
                onChange({ type: "webhook", url: "", method: "POST" });
              } else if (val === "email") {
                onChange({ type: "email", address: "" });
              } else if (val === "store") {
                onChange({
                  type: "store",
                  description: "Local storage",
                });
              }
            }}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full max-w-xs"
          >
            <option value="none">No routing (log only)</option>
            <option value="webhook">Webhook</option>
            <option value="email">Email</option>
            <option value="store">Store locally</option>
          </select>
        </div>

        {route?.destination.type === "webhook" && (
          <div className="flex gap-3">
            <input
              type="url"
              placeholder="https://hooks.example.com/..."
              value={route.destination.type === "webhook" ? route.destination.url : ""}
              onChange={(e) => {
                if (route.destination.type === "webhook") {
                  onChange({
                    type: "webhook",
                    url: e.target.value,
                    method: route.destination.method,
                  });
                }
              }}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
            <select
              value={route.destination.type === "webhook" ? route.destination.method : "POST"}
              onChange={(e) => {
                if (route.destination.type === "webhook") {
                  onChange({
                    type: "webhook",
                    url: route.destination.url,
                    method: e.target.value as "POST" | "GET",
                  });
                }
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="POST">POST</option>
              <option value="GET">GET</option>
            </select>
          </div>
        )}

        {route?.destination.type === "email" && (
          <input
            type="email"
            placeholder="submissions@example.com"
            value={route.destination.address}
            onChange={(e) =>
              onChange({ type: "email", address: e.target.value })
            }
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full max-w-md"
          />
        )}
      </div>
    </div>
  );
}
