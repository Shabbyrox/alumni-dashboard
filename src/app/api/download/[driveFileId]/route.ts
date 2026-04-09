import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDriveService } from "@/lib/drive";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ driveFileId: string }> }
) {
  // 1. Verify the user is authenticated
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

    // 2. Get the file metadata first (for the filename)
    const fileMeta = await drive.files.get({
      fileId: driveFileId,
      fields: "name, mimeType",
    });

    const fileName = fileMeta.data.name || `alumni-data-${driveFileId}.xlsx`;

    // 3. Download the file as a stream
    const response = await drive.files.get(
      { fileId: driveFileId, alt: "media" },
      { responseType: "stream" }
    );

    // 4. Collect the stream into a buffer
    const chunks: Buffer[] = [];
    for await (const chunk of response.data as AsyncIterable<Buffer>) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    // 5. Return the file with proper headers
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": buffer.length.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch (error: unknown) {
    console.error("Google Drive download error:", error);

    const message =
      error instanceof Error ? error.message : "Failed to download file";
    const status =
      error instanceof Error && "code" in error
        ? (error as { code: number }).code
        : 500;

    return NextResponse.json(
      { error: message },
      { status: typeof status === "number" ? status : 500 }
    );
  }
}
