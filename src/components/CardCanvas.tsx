"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { drawCard, CARD_W, CARD_H, type CardData } from "@/lib/canvasRenderer";
import { slugify } from "@/lib/imageUtils";

interface CardCanvasProps {
  photo: HTMLImageElement | null;
  name: string;
  stack: string;
  builderTitle: string;
  builderNumber: string;
}

type ShareState = "idle" | "uploading" | "success" | "error";

export default function CardCanvas({
  photo,
  name,
  stack,
  builderTitle,
  builderNumber,
}: CardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [shareState, setShareState] = useState<ShareState>("idle");
  const [shareError, setShareError] = useState<string>("");

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, CARD_W, CARD_H);

    const cardData: CardData = {
      photo,
      name,
      stack,
      builderTitle,
      builderNumber,
    };

    drawCard(ctx, cardData);
  }, [photo, name, stack, builderTitle, builderNumber]);

  // Debounced re-render on prop changes
  useEffect(() => {
    if (renderTimeoutRef.current) {
      clearTimeout(renderTimeoutRef.current);
    }
    renderTimeoutRef.current = setTimeout(render, 80);

    return () => {
      if (renderTimeoutRef.current) {
        clearTimeout(renderTimeoutRef.current);
      }
    };
  }, [render]);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `hh-goa-2026-${slugify(name || "builder")}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      },
      "image/png"
    );
  }, [name]);

  const handleShare = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setShareState("uploading");
    setShareError("");

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png")
    );
    if (!blob) {
      setShareState("error");
      setShareError("Could not generate image.");
      return;
    }

    const filename = `hh-goa-2026-${slugify(name || "builder")}.png`;
    const file = new File([blob], filename, { type: "image/png" });

    const caption =
      "Just built my Hacker House Goa 2026 Builder ID 🛠️🌴 #FrameInGoa #HackerHouseGoa";

    // 1. Try Web Share API first (mobile — attaches image directly to share sheet)
    if (
      typeof navigator !== "undefined" &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({ text: caption, files: [file] });
        setShareState("idle");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          // User cancelled — not an error
          setShareState("idle");
          return;
        }
        // Other error — fall through to link-based path
      }
    }

    // 2. Fallback: Upload PNG + metadata → get share link → open Twitter intent
    try {
      const formData = new FormData();
      formData.append("image", blob, filename);
      formData.append("name", name);
      formData.append("stack", stack);
      formData.append("builderTitle", builderTitle);
      formData.append("builderNumber", builderNumber);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (res.ok && json.url) {
        // Share link with card page URL so X can render the OG card image
        const shareUrl = `${window.location.origin}${json.url}`;
        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          caption
        )}&url=${encodeURIComponent(shareUrl)}`;
        window.open(tweetUrl, "_blank", "noopener,noreferrer");
        setShareState("success");
        // Reset after 3s
        setTimeout(() => setShareState("idle"), 3000);
      } else if (res.status === 503) {
        // Blob not configured — open Tweet with just caption (no link preview)
        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}`;
        window.open(tweetUrl, "_blank", "noopener,noreferrer");
        setShareState("idle");
      } else {
        throw new Error(json.error ?? "Upload failed");
      }
    } catch (err) {
      console.error("Share error:", err);
      // Last resort — open Twitter with caption only, no image
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}`;
      window.open(tweetUrl, "_blank", "noopener,noreferrer");
      setShareState("error");
      setShareError("Couldn't upload image. Opening X with caption only.");
      setTimeout(() => {
        setShareState("idle");
        setShareError("");
      }, 4000);
    }
  }, [name, stack, builderTitle, builderNumber]);

  const isUploading = shareState === "uploading";

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Canvas preview */}
      <div className="w-full max-w-md relative">
        {/* Decorative frame shadow */}
        <div className="absolute -inset-2 bg-gradient-to-b from-gold/20 via-transparent to-pink/20 rounded-3xl blur-xl" />
        <div className="relative w-full" style={{ aspectRatio: `${CARD_W}/${CARD_H}` }}>
          <canvas
            ref={canvasRef}
            width={CARD_W}
            height={CARD_H}
            className="w-full h-full rounded-2xl shadow-2xl"
          />
        </div>
      </div>

      {/* Error / success feedback */}
      {shareError && (
        <p className="text-pink text-xs font-mono text-center max-w-sm px-2">
          ⚠ {shareError}
        </p>
      )}
      {shareState === "success" && !shareError && (
        <p className="text-gold text-xs font-mono text-center">
          ✓ Opened X — paste your image and tweet! 🌴
        </p>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 w-full max-w-md">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 btn-gold rounded-xl text-sm md:text-base"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download PNG
        </button>
        <button
          onClick={handleShare}
          disabled={isUploading}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 btn-pink rounded-xl text-sm md:text-base disabled:opacity-60 disabled:cursor-wait transition-opacity"
        >
          {isUploading ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Uploading…
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share to X
            </>
          )}
        </button>
      </div>
    </div>
  );
}
