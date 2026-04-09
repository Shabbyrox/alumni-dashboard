import PreviewTableClient from "../PreviewTableClient";

type Props = {
  params: Promise<{ driveFileId: string }>;
};

export default async function PreviewPage({ params }: Props) {
  const { driveFileId } = await params;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            Data Preview
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Preview of the first worksheet for the selected department file.
          </p>
        </div>
        <div>
          <a
            href={`/api/download/${driveFileId}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
          >
            Download Original Excel
          </a>
        </div>
      </div>

      <PreviewTableClient driveFileId={driveFileId} />
    </div>
  );
}
