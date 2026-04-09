"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { ShieldCheck, LogIn, AlertTriangle, GraduationCap, Lock, Database, ArrowRight } from "lucide-react";

function LoginContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const error = searchParams.get("error");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch {
      setIsLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-primary)" }}>
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin-slow" style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-primary)" }}>
      {/* Gradient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/3 -right-20 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)" }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 py-6 px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, var(--accent), #8b5cf6)" }}
          >
            <GraduationCap size={22} color="white" />
          </div>
          <span className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Alumni Explorer
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 pb-20">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Card */}
          <div
            className="rounded-2xl p-8 border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
                  boxShadow: "0 8px 32px rgba(99, 102, 241, 0.25)",
                }}
              >
                <ShieldCheck size={32} color="white" />
              </div>
            </div>

            <h1
              className="text-2xl font-bold text-center mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Alumni Data Explorer
            </h1>
            <p
              className="text-center mb-8 text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Secure administrative portal for accessing alumni records.
              <br />
              Authorized personnel only.
            </p>

            {/* Error */}
            {error && (
              <div
                className="flex items-center gap-3 p-4 rounded-xl mb-6"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                }}
              >
                <AlertTriangle size={18} style={{ color: "var(--danger)", flexShrink: 0 }} />
                <p className="text-sm" style={{ color: "var(--danger)" }}>
                  {error === "AccessDenied"
                    ? "Access Denied — your email is not authorized. Contact your administrator."
                    : "An error occurred during sign-in. Please try again."}
                </p>
              </div>
            )}

            {/* Sign In Button */}
            <button
              onClick={handleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer"
              style={{
                background: isLoading
                  ? "rgba(99, 102, 241, 0.5)"
                  : "linear-gradient(135deg, var(--accent), #8b5cf6)",
                color: "white",
                boxShadow: isLoading ? "none" : "0 4px 16px rgba(99, 102, 241, 0.3)",
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(99, 102, 241, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(99, 102, 241, 0.3)";
              }}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin-slow" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign in with Google
                </>
              )}
            </button>

            {/* Security badge */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <Lock size={12} style={{ color: "var(--text-muted)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                Whitelist-protected access
              </span>
            </div>
          </div>

          {/* Feature pills */}
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            {[
              { icon: ShieldCheck, label: "Secure Auth" },
              { icon: Database, label: "Drive Integration" },
              { icon: ArrowRight, label: "Instant Access" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <Icon size={12} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-primary)" }}>
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin-slow" style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }} />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
