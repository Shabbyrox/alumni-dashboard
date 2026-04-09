import { google } from "googleapis";

export interface DriveFile {
  department: string;
  driveFileId: string;
  fileName: string;
}

export type DriveDataMap = Record<string, DriveFile[]>;

// In-memory cache
let cachedData: DriveDataMap | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function getServiceAuth() {
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(
        /\\n/g,
        "\n"
      ),
    },
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
}

/**
 * Parses a Drive filename like "2025_IT.xlsx" or "1990_Production_Engineering.xlsx"
 * into { year, department }.
 */
function parseFileName(
  name: string
): { year: string; department: string } | null {
  // Remove .xlsx extension
  const withoutExt = name.replace(/\.xlsx$/i, "");

  // Match: YYYY_DEPARTMENT (where department may contain underscores)
  const match = withoutExt.match(/^(\d{4})_(.+)$/);
  if (!match) return null;

  const year = match[1];
  // Convert underscores to spaces for display: "Production_Engineering" → "Production Engineering"
  const department = match[2].replace(/_/g, " ");

  return { year, department };
}

/**
 * Extracts the folder ID from a raw ID or full Google Drive URL.
 * Handles formats like:
 *   - "1HvxtouQb7NOpEshw9uPzB5DM1GhLs9Rb" (raw ID)
 *   - "https://drive.google.com/drive/folders/1HvxtouQb7NOpEshw9uPzB5DM1GhLs9Rb"
 *   - "https://drive.google.com/drive/folders/1HvxtouQb7NOpEshw9uPzB5DM1GhLs9Rb?usp=drive_link"
 */
function extractFolderId(input: string): string {
  // Try to extract from a URL
  const match = input.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (match) return match[1];
  // Otherwise treat the whole string as the ID (strip whitespace/query params)
  return input.split("?")[0].trim();
}

/**
 * Fetches all .xlsx files from the configured Google Drive folder,
 * parses their names, and returns a structured mapping of year → departments.
 * Results are cached in memory for 5 minutes.
 */
export async function getDriveData(): Promise<DriveDataMap> {
  // Return cached data if still fresh
  const now = Date.now();
  if (cachedData && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedData;
  }

  const rawFolderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  if (!rawFolderId) {
    console.error("GOOGLE_DRIVE_FOLDER_ID is not set");
    return {};
  }

  const folderId = extractFolderId(rawFolderId);

  const auth = getServiceAuth();
  const drive = google.drive({ version: "v3", auth });

  const dataMap: DriveDataMap = {};

  let pageToken: string | undefined;

  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and mimeType='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' and trashed=false`,
      fields: "nextPageToken, files(id, name)",
      pageSize: 1000,
      pageToken,
    });

    const files = res.data.files ?? [];

    for (const file of files) {
      if (!file.name || !file.id) continue;

      const parsed = parseFileName(file.name);
      if (!parsed) {
        console.warn(`Skipping file with unexpected name format: ${file.name}`);
        continue;
      }

      if (!dataMap[parsed.year]) {
        dataMap[parsed.year] = [];
      }

      dataMap[parsed.year].push({
        department: parsed.department,
        driveFileId: file.id,
        fileName: file.name,
      });
    }

    pageToken = res.data.nextPageToken ?? undefined;
  } while (pageToken);

  // Sort departments alphabetically within each year
  for (const year of Object.keys(dataMap)) {
    dataMap[year].sort((a, b) => a.department.localeCompare(b.department));
  }

  // Update cache
  cachedData = dataMap;
  cacheTimestamp = now;

  return dataMap;
}

/**
 * Returns the Google Drive auth instance for downloading files.
 */
export function getDriveService() {
  const auth = getServiceAuth();
  return google.drive({ version: "v3", auth });
}
