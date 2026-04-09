"use client";

import React, { useEffect, useMemo, useState } from "react";

type Props = {
  driveFileId: string;
};

export default function PreviewTableClient({ driveFileId }: Props) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setData([]);

    (async function fetchPreview() {
      try {
        const res = await fetch(`/api/preview/${driveFileId}`);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body?.error || res.statusText || "Failed to fetch preview");
        }
        const json = await res.json();
        if (mounted && Array.isArray(json)) {
          setData(json);
        }
      } catch (err: any) {
        if (mounted) setError(err?.message || String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [driveFileId]);

  const columns = useMemo(() => {
    return data.length > 0 ? Object.keys(data[0]) : [];
  }, [data]);

  const filtered = useMemo(() => {
    if (!query) return data;
    const q = query.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const v = row[col];
        return v !== null && v !== undefined && String(v).toLowerCase().includes(q);
      })
    );
  }, [data, query, columns]);

  if (loading) {
    return (
      <div className="py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-1/3 bg-gray-300 rounded" />
          <div className="h-10 w-1/2 bg-gray-200 rounded" />
          <div className="h-64 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all columns..."
            className="px-3 py-2 rounded-lg border w-full sm:w-72 bg-white/5 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        {columns.length === 0 ? (
          <div className="py-12 text-sm text-muted">No data found in the first worksheet.</div>
        ) : (
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="text-left">
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-3 py-2 text-xs uppercase tracking-wider text-muted sticky top-0"
                    style={{ background: "var(--bg-card)" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={i} className="odd:bg-white/2 even:bg-white/3">
                  {columns.map((col) => (
                    <td key={col} className="px-3 py-2 align-top text-sm" style={{ color: "var(--text-primary)" }}>
                      {row[col] === null || row[col] === undefined ? "" : String(row[col])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
