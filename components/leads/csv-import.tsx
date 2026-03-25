"use client";

import { useState } from "react";
import Papa from "papaparse";

export function CsvImport() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">CSV import</h3>
          <p className="text-sm text-slate-600">Upload a CSV with columns like `firstName`, `email`, `company`, `title`, and `tags`.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white">
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) {
                return;
              }

              setLoading(true);
              setMessage(null);

              Papa.parse<Record<string, string>>(file, {
                header: true,
                skipEmptyLines: true,
                complete: async ({ data }) => {
                  const response = await fetch("/api/leads", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                  });

                  setLoading(false);

                  if (!response.ok) {
                    setMessage("Import failed.");
                    return;
                  }

                  setMessage(`Imported ${data.length} rows. Refresh to see updates.`);
                },
              });
            }}
          />
          {loading ? "Importing..." : "Choose CSV"}
        </label>
      </div>
      {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}
