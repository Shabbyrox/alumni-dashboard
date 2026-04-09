export default function Loading() {
  return (
    <div className="py-6">
      {/* Top controls skeleton: search + download */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="w-full max-w-lg">
          <div className="h-10 rounded-lg bg-slate-200 animate-pulse" />
        </div>
        <div className="w-36">
          <div className="h-10 rounded-lg bg-slate-200 animate-pulse ml-auto" />
        </div>
      </div>

      {/* Table skeleton */}
      <div className="rounded-lg border bg-white p-4" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        {/* Table header skeleton */}
        <div className="h-8 rounded bg-slate-300 animate-pulse mb-3" />

        {/* Rows skeleton (8 rows) */}
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center h-12 rounded bg-slate-100 border-b border-slate-200 px-3 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
