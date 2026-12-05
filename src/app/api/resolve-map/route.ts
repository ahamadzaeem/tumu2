import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ success: false, message: "Missing url" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    const finalUrl = res.url || url;
    // Match @lat,lng or !3dlat!4dlng or q=lat,lng
    const atMatch = finalUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    const dataMatch = finalUrl.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    const qMatch = finalUrl.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/);

    const match = atMatch || dataMatch || qMatch;
    if (match) {
      return NextResponse.json({
        success: true,
        latitude: parseFloat(match[1]),
        longitude: parseFloat(match[2]),
        resolvedUrl: finalUrl,
      });
    }

    return NextResponse.json({
      success: true,
      latitude: null,
      longitude: null,
      resolvedUrl: finalUrl,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to resolve map link" },
      { status: 500 }
    );
  }
}
