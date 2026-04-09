import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { DashboardShell } from "./components/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  return (
    <DashboardShell
      userName={session.user.name ?? "User"}
      userImage={session.user.image ?? undefined}
      userEmail={session.user.email ?? ""}
    >
      {children}
    </DashboardShell>
  );
}
