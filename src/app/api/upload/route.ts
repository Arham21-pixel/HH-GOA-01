import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const imageBlob = formData.get("image");
    const name = (formData.get("name") as string | null) || "";
    const stack = (formData.get("stack") as string | null) || "";
    const builderTitle = (formData.get("builderTitle") as string | null) || "";
    const builderNumber = (formData.get("builderNumber") as string | null) || "";

    if (!imageBlob || !(imageBlob instanceof Blob)) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    const cardId = randomUUID().slice(0, 8);

    // Check if Vercel Blob token is configured
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        {
          error: "Blob storage not configured. Set BLOB_READ_WRITE_TOKEN env var.",
          url: `/card/${cardId}`,
          imageUrl: null,
        },
        { status: 503 }
      );
    }

    // Upload card PNG to Vercel Blob
    const imageUpload = await put(`cards/${cardId}.png`, imageBlob, {
      access: "public",
      contentType: "image/png",
    });

    // Upload card metadata JSON sidecar so the /card/[id] page can
    // render per-user OG title without a database.
    const metadata = JSON.stringify({
      id: cardId,
      name,
      stack,
      builderTitle,
      builderNumber,
      imageUrl: imageUpload.url,
      createdAt: new Date().toISOString(),
    });

    await put(`cards/${cardId}.json`, metadata, {
      access: "public",
      contentType: "application/json",
      // cache for 30 days, the data is immutable
      cacheControlMaxAge: 60 * 60 * 24 * 30,
    });

    return NextResponse.json({
      id: cardId,
      url: `/card/${cardId}`,
      imageUrl: imageUpload.url,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image. Please try again." },
      { status: 500 }
    );
  }
}
