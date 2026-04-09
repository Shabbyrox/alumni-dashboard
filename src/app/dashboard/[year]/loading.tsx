export default function Loading() {
  return (
    <div className="py-6">
      {/* Title skeleton */}
      <div className="mb-6">
        <div className="h-6 w-48 rounded-lg bg-slate-200 animate-pulse" />
      </div>

      {/* Grid of pulsing cards (6) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-32 rounded-xl border bg-slate-50 p-4 flex flex-col justify-between"
            style={{ borderColor: 'rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-lg bg-slate-200 animate-pulse" />
              <div className="w-20 h-4 rounded bg-slate-200 animate-pulse" />
            </div>

            <div className="mt-4">
              <div className="h-4 w-3/4 rounded bg-slate-200 animate-pulse mb-2" />
              <div className="h-3 w-1/2 rounded bg-slate-200 animate-pulse" />
            </div>

            <div className="mt-3">
              <div className="h-8 w-full rounded-lg bg-slate-200 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
