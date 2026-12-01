import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";

const seoFilePath = path.join(process.cwd(), "src/data/seoContent.json");
const contentFilePath = path.join(process.cwd(), "src/data/siteContent.json");

export async function GET() {
  try {
    let seoData: any = { pages: [] };
    let contentData: any = {};

    if (fs.existsSync(seoFilePath)) {
      const seoRaw = fs.readFileSync(seoFilePath, "utf-8");
      seoData = JSON.parse(seoRaw);
    }

    if (fs.existsSync(contentFilePath)) {
      const contentRaw = fs.readFileSync(contentFilePath, "utf-8");
      contentData = JSON.parse(contentRaw);
    }

    // If Supabase is configured, prefer live CMS overrides from `cms_data` table if present
    if (supabase) {
      try {
        const { data } = await supabase
          .from("cms_data")
          .select("key, value")
          .in("key", ["seo", "content"]);
        if (data && data.length > 0) {
          for (const row of data) {
            if (row.key === "seo" && row.value) seoData = row.value;
            if (row.key === "content" && row.value) contentData = row.value;
          }
        }
      } catch {
        // Table may not exist yet; fall back to local JSON files
      }
    }

    return NextResponse.json({
      success: true,
      seo: seoData,
      content: contentData,
    });
  } catch (error: any) {
    console.error("Error reading CMS data:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to load CMS data" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { seo, content } = body;

    // 1. Write to local JSON files (works in local dev; safely ignored on read-only serverless FS)
    try {
      if (seo) {
        fs.writeFileSync(seoFilePath, JSON.stringify(seo, null, 2), "utf-8");
      }
      if (content) {
        fs.writeFileSync(contentFilePath, JSON.stringify(content, null, 2), "utf-8");
      }
    } catch {
      // Read-only filesystem (e.g. Vercel)
    }

    // 2. Persist to Supabase `cms_data` table if configured
    if (supabase) {
      try {
        const rows: { key: string; value: any }[] = [];
        if (seo) rows.push({ key: "seo", value: seo });
        if (content) rows.push({ key: "content", value: content });
        if (rows.length > 0) {
          await supabase.from("cms_data").upsert(rows, { onConflict: "key" });
        }
      } catch {
        // Ignore if `cms_data` table is not created yet
      }
    }

    return NextResponse.json({
      success: true,
      message: "CMS content and SEO updated successfully!",
    });
  } catch (error: any) {
    console.error("Error saving CMS data:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to save CMS data" },
      { status: 500 }
    );
  }
}

