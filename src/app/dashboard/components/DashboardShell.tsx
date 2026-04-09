"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LogOut,
  ChevronRight,
  Home,
  Calendar,
  Building2,
} from "lucide-react";
import { useState } from "react";

interface DashboardShellProps {
  userName: string;
  userImage?: string;
  userEmail: string;
  children: React.ReactNode;
}

function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const crumbs: { label: string; href: string; icon: React.ReactNode }[] = [];

  if (segments.length >= 1 && segments[0] === "dashboard") {
    crumbs.push({
      label: "Dashboard",
      href: "/dashboard",
      icon: <Home size={14} />,
    });
  }

  if (segments.length >= 2) {
    crumbs.push({
      label: `Year ${segments[1]}`,
      href: `/dashboard/${segments[1]}`,
      icon: <Calendar size={14} />,
    });
  }

  return (
    <nav className="flex items-center gap-1.5 text-sm flex-wrap">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={crumb.href} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight
                size={14}
                style={{ color: "var(--text-muted)" }}
              />
            )}
            {isLast ? (
              <span
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  color: "var(--accent-light)",
                  background: "var(--accent-glow)",
                }}
              >
                {crumb.icon}
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors duration-200 hover:bg-[var(--bg-card-hover)]"
                style={{ color: "var(--text-secondary)" }}
              >
                {crumb.icon}
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function DashboardShell({
  userName,
  userImage,
  userEmail,
  children,
}: DashboardShellProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Top bar */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{
          background: "rgba(10, 14, 26, 0.85)",
          borderColor: "var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left: Logo */}
          <Link href="/dashboard" className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
              }}
            >
              <GraduationCap size={20} color="white" />
            </div>
            <span
              className="font-semibold text-sm hidden sm:inline"
              style={{ color: "var(--text-primary)" }}
            >
              Alumni Explorer
            </span>
          </Link>

          {/* Center: Breadcrumbs */}
          <div className="hidden md:flex">
            <Breadcrumbs />
          </div>

          {/* Right: User menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-colors duration-200 cursor-pointer"
              style={{
                background: showMenu ? "var(--bg-card)" : "transparent",
                border: `1px solid ${showMenu ? "var(--border-hover)" : "transparent"}`,
              }}
              onMouseEnter={(e) => {
                if (!showMenu)
                  e.currentTarget.style.background = "var(--bg-card)";
              }}
              onMouseLeave={(e) => {
                if (!showMenu)
                  e.currentTarget.style.background = "transparent";
              }}
            >
              {userImage ? (
                <img
                  src={userImage}
                  alt={userName}
                  className="w-7 h-7 rounded-full"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent), #8b5cf6)",
                    color: "white",
                  }}
                >
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
              <span
                className="text-sm font-medium hidden sm:inline"
                style={{ color: "var(--text-primary)" }}
              >
                {userName.split(" ")[0]}
              </span>
            </button>

            {/* Dropdown */}
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowMenu(false)}
                />
                <div
                  className="absolute right-0 top-full mt-2 w-64 rounded-xl border p-2 z-50"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border)",
                    boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
                  }}
                >
                  <div className="px-3 py-2.5 mb-1">
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {userName}
                    </p>
                    <p
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {userEmail}
                    </p>
                  </div>
                  <div
                    className="h-px mx-2 mb-1"
                    style={{ background: "var(--border)" }}
                  />
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 cursor-pointer"
                    style={{ color: "var(--danger)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(239, 68, 68, 0.1)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <LogOut size={16} />
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Mobile breadcrumbs */}
        <div
          className="md:hidden px-6 pb-3 border-t pt-2"
          style={{ borderColor: "var(--border)" }}
        >
          <Breadcrumbs />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer
        className="border-t py-4 px-6"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} Alumni Data Explorer
          </p>
          <div className="flex items-center gap-1.5">
            <Building2 size={12} style={{ color: "var(--text-muted)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              College Administration Portal
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
