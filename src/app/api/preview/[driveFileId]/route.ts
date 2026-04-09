import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDriveService } from "@/lib/drive";
import * as XLSX from "xlsx";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ driveFileId: string }> }
) {
  // Auth check (reuse existing auth helper)
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { driveFileId } = await params;
  if (!driveFileId) {
    return NextResponse.json({ error: "Missing file ID" }, { status: 400 });
  }

  try {
    const drive = getDriveService();

    // Download file as stream
    const response = await drive.files.get(
      { fileId: driveFileId, alt: "media" },
      { responseType: "stream" }
    );

    const chunks: Buffer[] = [];
    for await (const chunk of response.data as AsyncIterable<Buffer | Uint8Array>) {
      // Normalize chunk to Buffer
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);

    // Parse workbook using xlsx
    let workbook: XLSX.WorkBook;
    try {
      workbook = XLSX.read(buffer, { type: "buffer" });
    } catch (err) {
      console.error("XLSX parse error:", err);
      return NextResponse.json({ error: "Failed to parse Excel file" }, { status: 400 });
    }

    const firstSheetName = workbook.SheetNames?.[0];
    if (!firstSheetName) {
      return NextResponse.json({ error: "No sheets found in Excel file" }, { status: 400 });
    }

    const sheet = workbook.Sheets[firstSheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: null });

    return NextResponse.json(rows, { status: 200 });
  } catch (error: unknown) {
    console.error("Preview error:", error);
    const message = error instanceof Error ? error.message : "Failed to preview file";
    const status = (error as any)?.code ?? 500;
    return NextResponse.json(
      { error: message },
      { status: typeof status === "number" ? status : 500 }
    );
  }
}
