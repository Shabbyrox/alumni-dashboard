"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Building2,
  Download,
  FileSpreadsheet,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface DepartmentFile {
  department: string;
  driveFileId: string;
  fileName: string;
}

export default function DepartmentPage() {
  const params = useParams<{ year: string }>();
  const year = params.year;
  const router = useRouter();

  const [departments, setDepartments] = useState<DepartmentFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadResult, setDownloadResult] = useState<
    Record<string, "success" | "error">
  >({});

  useEffect(() => {
    async function fetchDepartments() {
      try {
        const res = await fetch(`/api/departments/${year}`);
        if (res.ok) {
          const data = await res.json();
          setDepartments(data);
        }
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDepartments();
  }, [year]);

  const handleDownload = async (driveFileId: string, department: string) => {
    setDownloading(driveFileId);
    setDownloadResult((prev) => {
      const next = { ...prev };
      delete next[driveFileId];
      return next;
    });

    try {
      const res = await fetch(`/api/download/${driveFileId}`);

      if (!res.ok) {
        throw new Error(`Download failed: ${res.statusText}`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${department.replace(/\s+/g, "_")}_${year}.xlsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadResult((prev) => ({ ...prev, [driveFileId]: "success" }));
    } catch (error) {
      console.error("Download error:", error);
      setDownloadResult((prev) => ({ ...prev, [driveFileId]: "error" }));
    } finally {
      setDownloading(null);
    }
  };

  // Department color mapping (for visual variety)
  const departmentColors: Record<string, string> = {
    "Computer Engineering": "#6366f1",
    "Information Technology": "#8b5cf6",
    IT: "#8b5cf6",
    "Electronics & Telecom": "#06b6d4",
    "Electronics Telecom": "#06b6d4",
    "Mechanical Engineering": "#f59e0b",
    "Civil Engineering": "#22c55e",
    "Production Engineering": "#ec4899",
  };

  function getColor(dept: string): string {
    if (departmentColors[dept]) return departmentColors[dept];
    // Generate a consistent color from the department name
    let hash = 0;
    for (let i = 0; i < dept.length; i++) {
      hash = dept.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 60%, 60%)`;
  }

  // Loading skeleton
  if (loading) {
    return (
      <div>
        <div className="mb-8">
          <div
            className="h-5 w-32 rounded-lg mb-4 animate-shimmer"
          />
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl animate-shimmer" />
            <div>
              <div className="h-7 w-48 rounded-lg mb-1.5 animate-shimmer" />
              <div className="h-4 w-32 rounded-lg animate-shimmer" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-xl border p-6"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
            >
              <div className="w-12 h-12 rounded-xl mb-4 animate-shimmer" />
              <div className="h-5 w-40 rounded-lg mb-2 animate-shimmer" />
              <div className="h-3 w-28 rounded-lg mb-5 animate-shimmer" />
              <div className="h-11 w-full rounded-xl animate-shimmer" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // No data state
  if (departments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
          }}
        >
          <AlertCircle size={36} style={{ color: "var(--text-muted)" }} />
        </div>
        <h2
          className="text-xl font-bold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          No Records Found
        </h2>
        <p
          className="text-sm mb-6 text-center max-w-md"
          style={{ color: "var(--text-secondary)" }}
        >
          There are no alumni records available for the year{" "}
          <strong>{year}</strong>. Try selecting a different year.
        </p>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            color: "var(--text-primary)",
          }}
        >
          <ArrowLeft size={16} />
          Back to Timeline
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Back link */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium mb-6 transition-colors duration-200"
        style={{ color: "var(--text-secondary)" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.color = "var(--accent-light)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = "var(--text-secondary)")
        }
      >
        <ArrowLeft size={16} />
        Back to Timeline
      </Link>

      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "var(--accent-glow)",
              color: "var(--accent-light)",
            }}
          >
            <Building2 size={20} />
          </div>
          <div>
            <h1
              className="text-2xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Class of {year}
            </h1>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {departments.length} department
              {departments.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>
      </div>

      {/* Department cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map(({ department, driveFileId, fileName }, index) => {
          const color = getColor(department);
          const isDownloading = downloading === driveFileId;
          const result = downloadResult[driveFileId];

          return (
            <div
              key={driveFileId}
              role="button"
              tabIndex={0}
              onClick={() => router.push(`/dashboard/preview/${driveFileId}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(`/dashboard/preview/${driveFileId}`);
                }
              }}
              className="animate-fade-in-up relative rounded-xl border p-6 transition-all duration-300 cursor-pointer"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border)",
                animationDelay: `${index * 80}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color;
                e.currentTarget.style.background = "var(--bg-card-hover)";
                e.currentTarget.style.boxShadow = `0 0 24px ${color}12`;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--bg-card)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Department icon */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${color}15`,
                    color,
                  }}
                >
                  <Building2 size={24} />
                </div>

                {/* Result indicator */}
                {result === "success" && (
                  <div
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "var(--success)" }}
                  >
                    <CheckCircle2 size={14} />
                    Downloaded
                  </div>
                )}
                {result === "error" && (
                  <div
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "var(--danger)" }}
                  >
                    <AlertCircle size={14} />
                    Failed
                  </div>
                )}
              </div>

              {/* Department name */}
              <h3
                className="text-lg font-semibold mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {department}
              </h3>
              <p
                className="text-xs mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                Alumni records • {year}
              </p>
              <p
                className="text-[10px] mb-4 truncate"
                style={{ color: "var(--text-muted)", opacity: 0.6 }}
                title={fileName}
              >
                {fileName}
              </p>

              {/* Download button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload(driveFileId, department);
                }}
                disabled={isDownloading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer"
                style={{
                  background: isDownloading ? `${color}20` : `${color}15`,
                  color: color,
                  border: `1px solid ${color}30`,
                }}
                onMouseEnter={(e) => {
                  if (!isDownloading) {
                    e.currentTarget.style.background = `${color}25`;
                    e.currentTarget.style.borderColor = `${color}50`;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = isDownloading
                    ? `${color}20`
                    : `${color}15`;
                  e.currentTarget.style.borderColor = `${color}30`;
                }}
              >
                {isDownloading ? (
                  <>
                    <Loader2 size={16} className="animate-spin-slow" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Download .xlsx
                  </>
                )}
              </button>

              {/* File type indicator */}
              <div className="flex items-center gap-1.5 justify-center mt-3">
                <FileSpreadsheet
                  size={11}
                  style={{ color: "var(--text-muted)" }}
                />
                <span
                  className="text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  Excel Spreadsheet
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
