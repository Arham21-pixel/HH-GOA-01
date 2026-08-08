import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

interface CardPageProps {
  params: { id: string };
}

interface CardMeta {
  id: string;
  name: string;
  stack: string;
  builderTitle: string;
  builderNumber: string;
  imageUrl: string;
  createdAt: string;
}

/** Fetch card metadata from the JSON sidecar stored in Vercel Blob */
async function fetchCardMeta(id: string): Promise<CardMeta | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;

  try {
    // We stored blobs with path cards/{id}.json — we need the blob store base URL.
    // Use the @vercel/blob list API to find it.
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: `cards/${id}.json` });
    if (blobs.length === 0) return null;

    const res = await fetch(blobs[0].url, {
      // ISR: cache per id for 30 days
      next: { revalidate: 60 * 60 * 24 * 30 },
    });
    if (!res.ok) return null;
    return (await res.json()) as CardMeta;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: CardPageProps): Promise<Metadata> {
  const { id } = params;
  const meta = await fetchCardMeta(id);

  const title = meta?.name
    ? `${meta.name}'s Builder Card | Hacker House गोवा 2026`
    : `Builder Card #${id.toUpperCase()} | Hacker House गोवा 2026`;

  const description = meta
    ? `${meta.name} is a ${meta.builderTitle} at Hacker House Goa 2026! Create your Builder ID at #FrameInGoa 🌴`
    : "Check out this Builder ID card from Hacker House Goa 2026! Create yours at #FrameInGoa";

  const imageUrl = meta?.imageUrl ?? "";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      ...(imageUrl && {
        images: [
          {
            url: imageUrl,
            width: 1080,
            height: 1350,
            alt: `${meta?.name ?? "Builder"}'s Hacker House Goa 2026 Builder ID Card`,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(imageUrl && { images: [imageUrl] }),
    },
  };
}

export default async function CardPage({ params }: CardPageProps) {
  const { id } = params;
  const meta = await fetchCardMeta(id);
  const imageUrl = meta?.imageUrl ?? "";

  return (
    <main className="min-h-screen bg-goa-green flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Top decorative border */}
      <div className="absolute top-0 left-0 right-0 tropical-border h-3" />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -right-[20%] w-[80vw] h-[80vw] rounded-full bg-goa-green-light/15 blur-3xl" />
        <div className="absolute -bottom-[30%] -left-[20%] w-[60vw] h-[60vw] rounded-full bg-gold/[0.03] blur-3xl" />
        <div className="absolute top-20 left-8 text-5xl opacity-10 animate-sway origin-bottom">🌴</div>
        <div className="absolute top-32 right-10 text-4xl opacity-10 animate-sway origin-bottom" style={{ animationDelay: "1s" }}>🌴</div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-lg w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold rounded-full shadow-lg shadow-gold/30">
          <span className="text-goa-green-deep font-mono text-sm tracking-wider font-black">
            HACKER HOUSE
          </span>
          <span className="text-pink font-bold text-sm">गोवा</span>
          <span className="text-goa-green-deep font-mono text-sm font-black">
            2026
          </span>
        </div>

        {/* Card image */}
        {imageUrl ? (
          <div className="w-full max-w-md relative">
            <div className="absolute -inset-2 bg-gradient-to-b from-gold/20 via-transparent to-pink/20 rounded-3xl blur-xl" />
            <Image
              src={imageUrl}
              alt={`${meta?.name ?? "Builder"}'s Hacker House Goa 2026 Builder ID Card`}
              width={1080}
              height={1350}
              className="relative w-full rounded-2xl shadow-2xl"
              unoptimized
            />
          </div>
        ) : (
          <div className="w-full max-w-md aspect-[1080/1350] bg-goa-green-dark rounded-2xl border-2 border-gold/20 flex items-center justify-center">
            <p className="text-cream/60 text-center px-8">
              Card image not available.
              <br />
              <span className="text-sm text-cream/30">
                This card may have expired or storage is not configured.
              </span>
            </p>
          </div>
        )}

        {/* Person + CTA */}
        <div className="text-center space-y-4">
          {meta?.name && (
            <p className="text-gold/60 font-mono text-xs tracking-widest uppercase">
              {meta.builderTitle && `${meta.builderTitle} · `}Builder #{meta.builderNumber}
            </p>
          )}
          <h1 className="text-2xl md:text-3xl font-black text-gold">
            {meta?.name ? (
              <>
                {meta.name}
                <span className="text-pink"> · </span>
                <span className="text-cream/70 text-xl">HH Goa 2026</span>
              </>
            ) : (
              <>Builder Card <span className="text-pink">#{id.toUpperCase()}</span></>
            )}
          </h1>
          <p className="text-cream/60">
            Want your own Builder ID? Create one in seconds! 🌴
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 btn-gold rounded-xl text-base"
          >
            Create Your Card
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
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>

        {/* Hashtag */}
        <p className="text-gold/40 text-xs font-mono">#FrameInGoa · #HackerHouseGoa</p>
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 right-0 tropical-border h-3" style={{ transform: "rotate(180deg)" }} />
    </main>
  );
}
