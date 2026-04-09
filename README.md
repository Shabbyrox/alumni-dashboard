# 🎓 NexTrack: Secure Alumni Dashboard

A high-performance, secure internal tool built for college administrations to manage, preview, and track alumni records directly from Google Drive without the need for a traditional database.

## 🚀 The Problem
College administrations often store alumni data in fragmented Excel files across various departments. Accessing these for a specific year or branch usually involves manual searching, downloading, and local parsing.

## 💡 The Solution: "No-DB" Architecture
NexTrack solves this by using **Google Drive as a Dynamic Database**. 
- **Automated Sync:** The app scans a centralized Google Drive folder for files named using the `YYYY_Department.xlsx` convention.
- **On-the-fly Parsing:** Instead of just downloading files, the server fetches the Excel stream, parses it into JSON via `xlsx`, and renders it as a searchable web table.
- **Zero Maintenance:** New batch data is added simply by dropping an Excel file into a Drive folder—no code changes or database migrations required.

---

## ✨ Key Features

- **🔐 Enterprise Security:**
  - Authenticated via **Google OAuth 2.0** (NextAuth).
  - Strict **Email Whitelisting** via server-side environment variables.
  - Protected API routes and server-side session validation.

- **📊 Interactive Data Experience:**
  - **Live Preview:** View Excel rows directly in the browser with high-performance rendering.
  - **Global Search:** Instant client-side filtering across 300+ rows and multiple columns.
  - **Dynamic Timeline:** Automatically generates a navigation grid from 1960 to the current year based on available Drive data.

- **⚡ Modern UX:**
  - **Next.js 15 & React 19:** Utilizing the latest App Router patterns and async server components.
  - **Loading Skeletons:** `animate-pulse` skeletons for zero layout shift and a premium "snappy" feel.
  - **Tailwind CSS:** Fully responsive design optimized for desktop and tablet views.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Auth:** NextAuth.js (Auth.js v5)
- **APIs:** Google Drive API v3 (via Service Account)
- **Data Parsing:** SheetJS (xlsx)
- **Styling:** Tailwind CSS

---

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/alumni-dashboard.git](https://github.com/YOUR_USERNAME/alumni-dashboard.git)
   cd alumni-dashboard
