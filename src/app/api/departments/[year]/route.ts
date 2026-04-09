import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDriveData } from "@/lib/drive";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ year: string }> }
) {
  // Verify authentication
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { year } = await params;

  try {
    const driveData = await getDriveData();
    const departments = driveData[year] ?? [];
    return NextResponse.json(departments);
  } catch (error) {
    console.error("Failed to fetch departments:", error);
    return NextResponse.json(
      { error: "Failed to fetch departments" },
      { status: 500 }
    );
  }
}
