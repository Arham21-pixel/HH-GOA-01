"use client";

import { useCallback, useState, useRef } from "react";

interface PhotoUploaderProps {
  onPhotoReady: (file: File) => void;
}

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];

export default function PhotoUploader({ onPhotoReady }: PhotoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): boolean => {
    const isValidType = ACCEPTED_TYPES.includes(file.type);
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    const isValidExt = ACCEPTED_EXTENSIONS.includes(ext);

    if (!isValidType && !isValidExt) {
      setError("Please upload a JPG, PNG, WebP, or HEIC image.");
      return false;
    }

    if (file.size > 25 * 1024 * 1024) {
      setError("Image is too large. Please upload an image under 25MB.");
      return false;
    }

    setError(null);
    return true;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      if (validateFile(file)) {
        onPhotoReady(file);
      }
    },
    [validateFile, onPhotoReady]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[60vh] px-4">
      {/* Title */}
      <div className="text-center mb-10">
        {/* Sun icon */}
        <div className="text-5xl mb-4 animate-float">☀️</div>

        {/* Brand badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold rounded-full mb-6 shadow-lg shadow-gold/30">
          <span className="text-goa-green-deep font-mono text-sm tracking-wider font-black">
            HACKER HOUSE
          </span>
          <span className="text-pink font-bold text-sm">गोवा</span>
          <span className="text-goa-green-deep font-mono text-sm font-black">
            2026
          </span>
        </div>

        {/* Brand title — matching the official branding */}
        <h1 className="mb-4 drop-shadow-lg text-center">
          <span className="block text-5xl md:text-7xl text-gold tracking-tight" style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}>
            HACKER{" "}
            <span className="relative inline-block">
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-pink text-3xl md:text-4xl font-black -rotate-6" style={{ fontFamily: "var(--font-noto-devanagari), sans-serif", WebkitTextStroke: "2px #FFD600" }}>
                गोवा
              </span>
            </span>
            {"  "}HOUSE
          </span>
          <span className="block text-gold/60 font-mono text-sm tracking-[0.3em] mt-2">
            GOA, INDIA · 28 - 31 OCT 2026
          </span>
        </h1>
        <p className="text-cream/80 text-lg md:text-xl max-w-md mx-auto">
          Upload your photo. Get your Builder ID.
          <br />
          Download & share. 🌴
        </p>
      </div>

      {/* Dropzone */}
      <button
        type="button"
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative w-full max-w-lg aspect-[4/3] rounded-3xl
          border-3 border-dashed transition-all duration-300 cursor-pointer
          flex flex-col items-center justify-center gap-4
          group
          ${
            isDragging
              ? "border-gold bg-gold/15 scale-[1.02] shadow-2xl shadow-gold/30"
              : "border-gold/40 bg-goa-green-dark/50 hover:border-gold hover:bg-goa-green-dark/70 hover:shadow-xl hover:shadow-gold/20"
          }
        `}
      >
        {/* Animated icon */}
        <div
          className={`
          text-6xl transition-transform duration-300
          ${isDragging ? "scale-125 animate-float" : "group-hover:scale-110"}
        `}
        >
          📸
        </div>

        <div className="text-center">
          <p
            className={`text-xl font-bold transition-colors ${
              isDragging ? "text-gold" : "text-cream"
            }`}
          >
            {isDragging ? "Drop it here!" : "Drop your photo"}
          </p>
          <p className="text-cream/50 text-sm mt-1">
            or tap to upload · JPG, PNG, WebP, HEIC
          </p>
        </div>

        {/* Gold corner decorations */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-3 border-l-3 border-gold rounded-tl-xl" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t-3 border-r-3 border-gold rounded-tr-xl" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-3 border-l-3 border-gold rounded-bl-xl" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-3 border-r-3 border-gold rounded-br-xl" />

        {/* Pink accent dots */}
        <div className="absolute top-4 left-14 w-2 h-2 rounded-full bg-pink" />
        <div className="absolute top-4 right-14 w-2 h-2 rounded-full bg-pink" />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.heic,.heif"
        className="hidden"
        onChange={handleInputChange}
      />

      {/* Error */}
      {error && (
        <div className="mt-4 px-5 py-3 bg-pink/20 border-2 border-pink/40 rounded-xl text-pink text-sm font-medium">
          {error}
        </div>
      )}
    </div>
  );
}
