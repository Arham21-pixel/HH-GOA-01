"use client";

interface CardFormProps {
  name: string;
  stack: string;
  builderTitle: string;
  onNameChange: (name: string) => void;
  onStackChange: (stack: string) => void;
  onTitleReroll: () => void;
  onChangePhoto: () => void;
}

export default function CardForm({
  name,
  stack,
  builderTitle,
  onNameChange,
  onStackChange,
  onTitleReroll,
  onChangePhoto,
}: CardFormProps) {
  return (
    <div className="w-full max-w-md space-y-5">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-gold font-black text-xl flex items-center gap-2">
          <span>✦</span> Your Details
        </h2>
        <button
          onClick={onChangePhoto}
          className="text-sm text-cream/60 hover:text-gold transition-colors flex items-center gap-1.5 group"
        >
          <svg
            className="w-4 h-4 group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Change photo
        </button>
      </div>

      {/* Name */}
      <div className="space-y-2">
        <label
          htmlFor="name-input"
          className="block text-sm font-mono text-gold/70 tracking-wider uppercase"
        >
          Name *
        </label>
        <input
          id="name-input"
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="What do they call you?"
          maxLength={40}
          className="w-full px-4 py-3.5 bg-goa-green-dark/60 border-2 border-gold/20 rounded-xl text-cream
                     placeholder:text-cream/25 focus:border-gold/60 focus:ring-2 focus:ring-gold/20
                     focus:bg-goa-green-dark/80 outline-none transition-all duration-200 text-lg font-medium"
        />
      </div>

      {/* Stack / Role */}
      <div className="space-y-2">
        <label
          htmlFor="stack-input"
          className="block text-sm font-mono text-gold/70 tracking-wider uppercase"
        >
          Stack / Role
        </label>
        <input
          id="stack-input"
          type="text"
          value={stack}
          onChange={(e) => onStackChange(e.target.value)}
          placeholder="e.g. Full-stack, React + Rust"
          maxLength={60}
          className="w-full px-4 py-3.5 bg-goa-green-dark/60 border-2 border-gold/20 rounded-xl text-cream
                     placeholder:text-cream/25 focus:border-gold/60 focus:ring-2 focus:ring-gold/20
                     focus:bg-goa-green-dark/80 outline-none transition-all duration-200 font-medium"
        />
      </div>

      {/* Builder Title */}
      <div className="space-y-2">
        <label className="block text-sm font-mono text-gold/70 tracking-wider uppercase">
          Builder Title
        </label>
        <div className="flex items-center gap-3">
          <div className="flex-1 px-4 py-3.5 bg-pink/15 border-2 border-pink/30 rounded-xl">
            <span className="text-pink font-bold italic text-base">
              &ldquo;{builderTitle}&rdquo;
            </span>
          </div>
          <button
            onClick={onTitleReroll}
            className="px-4 py-3.5 bg-gold/10 border-2 border-gold/30 rounded-xl
                       hover:bg-gold/20 hover:border-gold/50 active:scale-95
                       transition-all duration-150 text-xl"
            title="Reroll title"
          >
            🎲
          </button>
        </div>
      </div>

      {/* Tip */}
      <div className="pt-3 flex items-center gap-2">
        <span className="text-gold text-sm">🌴</span>
        <p className="text-xs text-cream/40 font-mono">
          Card updates live as you type — no save button needed
        </p>
      </div>
    </div>
  );
}
