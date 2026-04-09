import Link from "next/link";
import { getDriveData } from "@/lib/drive";
import {
  Calendar,
  FolderOpen,
  ArrowRight,
  GraduationCap,
  BarChart3,
  FileSpreadsheet,
} from "lucide-react";
import { YearCard } from "./components/YearCard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const driveData = await getDriveData();

  // Derive years dynamically from Drive file names (keys of driveData).
  // Convert to numbers and sort descending (newest first).
  const allYears = Object.keys(driveData)
    .map((y) => Number(y))
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => b - a);

  const totalRecords = Object.values(driveData).reduce(
    (acc, deps) => acc + deps.length,
    0
  );
  const totalDepartments = new Set(
    Object.values(driveData).flatMap((deps) => deps.map((d) => d.department))
  ).size;

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1
          className="text-2xl font-bold mb-1"
          style={{ color: "var(--text-primary)" }}
        >
          Timeline
        </h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Select a graduation year to explore alumni records
        </p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            icon: Calendar,
            label: "Years with Data",
            value: allYears.length,
            color: "var(--accent)",
          },
          {
            icon: BarChart3,
            label: "Departments",
            value: totalDepartments,
            color: "#8b5cf6",
          },
          {
            icon: FileSpreadsheet,
            label: "Total Records",
            value: totalRecords,
            color: "#06b6d4",
          },
        ].map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="flex items-center gap-4 p-4 rounded-xl border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}15`, color }}
            >
              <Icon size={20} />
            </div>
            <div>
              <p
                className="text-2xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {value}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Year grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {allYears.map((year, index) => {
          const yearStr = year.toString();
          const hasData = yearStr in driveData;
          const depCount = hasData ? driveData[yearStr].length : 0;

          return (
            <YearCard
              key={year}
              year={year}
              hasData={hasData}
              depCount={depCount}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
}
