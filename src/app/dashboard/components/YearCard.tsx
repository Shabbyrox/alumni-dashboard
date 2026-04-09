"use client";

import Link from "next/link";
import { GraduationCap, FolderOpen, ArrowRight } from "lucide-react";

interface YearCardProps {
  year: number;
  hasData: boolean;
  depCount: number;
  index: number;
}

export function YearCard({ year, hasData, depCount, index }: YearCardProps) {
  if (!hasData) {
    return (
      <div
        className="animate-fade-in-up relative p-5 rounded-xl border text-center opacity-40 cursor-not-allowed"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border)",
          animationDelay: `${Math.min(index * 20, 400)}ms`,
        }}
      >
        <p
          className="text-xl font-bold"
          style={{ color: "var(--text-muted)" }}
        >
          {year}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          No records
        </p>
      </div>
    );
  }

  return (
    <Link
      href={`/dashboard/${year}`}
      className="animate-fade-in-up group relative p-5 rounded-xl border text-center transition-all duration-300"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: `${Math.min(index * 20, 400)}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent)";
        e.currentTarget.style.background = "var(--bg-card-hover)";
        e.currentTarget.style.boxShadow =
          "0 0 24px rgba(99, 102, 241, 0.08)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.background = "var(--bg-card)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Active indicator dot */}
      <div
        className="absolute top-3 right-3 w-2 h-2 rounded-full"
        style={{ background: "var(--success)" }}
      />

      <div className="flex flex-col items-center gap-2">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-1 transition-colors duration-300"
          style={{
            background: "var(--accent-glow)",
            color: "var(--accent-light)",
          }}
        >
          <GraduationCap size={20} />
        </div>
        <p
          className="text-xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          {year}
        </p>
        <div className="flex items-center gap-1.5">
          <FolderOpen size={12} style={{ color: "var(--text-muted)" }} />
          <p
            className="text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {depCount} dept{depCount !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Hover arrow */}
      <div
        className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color: "var(--accent-light)" }}
      >
        <ArrowRight size={14} />
      </div>
    </Link>
  );
}
