"use client";

import { useState, useCallback } from "react";
import PhotoUploader from "@/components/PhotoUploader";
import CardCanvas from "@/components/CardCanvas";
import CardForm from "@/components/CardForm";
import { processImage } from "@/lib/imageUtils";
import {
  getStableTitle,
  getRandomTitle,
  generateBuilderNumber,
} from "@/lib/builderTitles";

export default function Home() {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [name, setName] = useState("");
  const [stack, setStack] = useState("");
  const [builderTitle, setBuilderTitle] = useState(getRandomTitle());
  const [builderNumber] = useState(() => generateBuilderNumber());
  const [hasPhoto, setHasPhoto] = useState(false);

  const handlePhotoReady = useCallback(
    async (file: File) => {
      setIsProcessing(true);
      try {
        const img = await processImage(file);
        setPhoto(img);
        setHasPhoto(true);
        if (name.trim()) {
          setBuilderTitle(getStableTitle(name));
        }
      } catch (err) {
        console.error("Failed to process image:", err);
        alert("Failed to process the image. Please try a different one.");
      } finally {
        setIsProcessing(false);
      }
    },
    [name]
  );

  const handleNameChange = useCallback((newName: string) => {
    setName(newName);
  }, []);

  const handleStackChange = useCallback((newStack: string) => {
    setStack(newStack);
  }, []);

  const handleTitleReroll = useCallback(() => {
    setBuilderTitle((prev) => getRandomTitle(prev));
  }, []);

  const handleChangePhoto = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".jpg,.jpeg,.png,.webp,.heic,.heif";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) handlePhotoReady(file);
    };
    input.click();
  }, [handlePhotoReady]);

  // Upload state — show dropzone
  if (!hasPhoto) {
    return (
      <main className="min-h-screen bg-goa-green flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top-right glow */}
          <div className="absolute -top-[30%] -right-[20%] w-[70vw] h-[70vw] rounded-full bg-goa-green-light/20 blur-3xl" />
          {/* Bottom-left glow */}
          <div className="absolute -bottom-[30%] -left-[20%] w-[60vw] h-[60vw] rounded-full bg-gold/[0.04] blur-3xl" />

          {/* Decorative palm trees (CSS) */}
          <div className="absolute top-10 left-8 text-6xl opacity-15 animate-sway origin-bottom">🌴</div>
          <div className="absolute top-20 right-10 text-5xl opacity-10 animate-sway origin-bottom" style={{ animationDelay: "1s" }}>🌴</div>
          <div className="absolute bottom-32 left-12 text-4xl opacity-10 animate-sway origin-bottom" style={{ animationDelay: "2s" }}>🌴</div>
          <div className="absolute bottom-40 right-8 text-5xl opacity-10 animate-sway origin-bottom" style={{ animationDelay: "0.5s" }}>🌴</div>

          {/* Wave decoration bottom */}
          <div className="absolute bottom-0 left-0 right-0 wave-line opacity-30" />
          <div className="absolute bottom-3 left-0 right-0 wave-line opacity-20" />
        </div>

        {/* Top decorative border */}
        <div className="absolute top-0 left-0 right-0 tropical-border h-3" />

        {/* Processing overlay */}
        {isProcessing && (
          <div className="fixed inset-0 bg-goa-green-deep/85 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="flex flex-col items-center gap-4">
              <div className="w-14 h-14 border-4 border-gold/30 border-t-gold rounded-full animate-spin" />
              <p className="text-gold font-bold text-lg">Processing your photo...</p>
              <p className="text-cream/50 text-sm">🌴 Getting the vibes ready</p>
            </div>
          </div>
        )}

        <PhotoUploader onPhotoReady={handlePhotoReady} />

        {/* Footer */}
        <div className="relative z-10 mt-12 text-center">
          <div className="tropical-border h-1 mb-4 max-w-xs mx-auto" />
          <p className="text-cream/30 text-xs font-mono">
            BUILT FOR HACKER HOUSE GOA 2026 · NO DATA STORED · YOUR PHOTO STAYS IN YOUR BROWSER
          </p>
        </div>
      </main>
    );
  }

  // Editor state — show canvas + form side by side
  return (
    <main className="min-h-screen bg-goa-green relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-goa-green-light/15 blur-3xl" />
        <div className="absolute -bottom-[15%] -left-[10%] w-[40vw] h-[40vw] rounded-full bg-gold/[0.03] blur-3xl" />
        <div className="absolute top-20 right-6 text-4xl opacity-10 animate-sway origin-bottom">🌴</div>
        <div className="absolute bottom-20 left-6 text-4xl opacity-10 animate-sway origin-bottom" style={{ animationDelay: "1.5s" }}>🌴</div>
      </div>

      {/* Top decorative border */}
      <div className="tropical-border h-3" />

      {/* Header bar */}
      <header className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4 border-b border-gold/10">
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 bg-gold rounded-full shadow-lg shadow-gold/20">
            <span className="text-goa-green-deep font-mono text-xs tracking-wider font-black">
              HACKER HOUSE
            </span>
            <span className="text-pink font-bold text-xs ml-1">गोवा</span>
            <span className="text-goa-green-deep font-mono text-xs font-black ml-1">
              2026
            </span>
          </div>
          <span className="text-cream/30 text-sm hidden md:inline">
            Builder ID Generator
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gold/60 text-xs font-mono">
            BUILDER #{builderNumber}
          </span>
          <span className="text-cream/20">·</span>
          <span className="text-cream/30 text-xs font-mono">28-31 OCT</span>
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 p-4 md:p-8 lg:p-12 max-w-6xl mx-auto">
        {/* Canvas preview */}
        <div className="w-full lg:w-auto lg:flex-shrink-0">
          <CardCanvas
            photo={photo}
            name={name}
            stack={stack}
            builderTitle={builderTitle}
            builderNumber={builderNumber}
          />
        </div>

        {/* Form */}
        <div className="w-full lg:w-auto lg:flex-1 lg:max-w-md">
          <CardForm
            name={name}
            stack={stack}
            builderTitle={builderTitle}
            onNameChange={handleNameChange}
            onStackChange={handleStackChange}
            onTitleReroll={handleTitleReroll}
            onChangePhoto={handleChangePhoto}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 border-t border-gold/10">
        <div className="tropical-border h-1 mb-4 max-w-xs mx-auto" />
        <p className="text-cream/25 text-xs font-mono">
          100% CLIENT-SIDE · NO DATA STORED · #FrameInGoa
        </p>
      </footer>
    </main>
  );
}
