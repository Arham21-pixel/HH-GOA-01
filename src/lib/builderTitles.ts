// Builder title list + selection logic

export const BUILDER_TITLES = [
  "Certified Ship-It Goblin",
  "Professional Yak Shaver",
  "Bug Whisperer",
  "Ctrl+S Enthusiast",
  "Prod Deploy Cowboy",
  "Overengineer-in-Chief",
  "The One Who Reads the Docs",
  "Merge Conflict Survivor",
  "Console.log Archaeologist",
  "Regex Wizard (Self-Proclaimed)",
  "Stack Overflow Resident",
  "Caffeine-Powered Debugger",
  "Git Blame Detective",
  "404 Explorer",
  "Semicolon Sommelier",
  "Chief Procrastination Officer",
  "Senior Copy-Paste Engineer",
  "localhost Legend",
  "NaN Whisperer",
  "The Human Linter",
  "Infinite Loop Escape Artist",
  "Tab vs Spaces Diplomat",
  "Deploy Friday Daredevil",
  "README-Driven Developer",
  "Chaos Monkey Handler",
  "Pixel-Perfect Perfectionist",
  "Async/Await Alchemist",
  "Docker Compose Poet",
  "Monorepo Wrangler",
  "TypeScript Evangelist",
];

/**
 * Hash a string to a number for stable title selection.
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Get a stable title based on the user's name.
 * Same name always returns the same title.
 */
export function getStableTitle(name: string): string {
  if (!name.trim()) return BUILDER_TITLES[0];
  const index = hashString(name.trim().toLowerCase()) % BUILDER_TITLES.length;
  return BUILDER_TITLES[index];
}

/**
 * Get a random title, optionally excluding a specific one.
 */
export function getRandomTitle(exclude?: string): string {
  const filtered = exclude
    ? BUILDER_TITLES.filter((t) => t !== exclude)
    : BUILDER_TITLES;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Generate a random builder number (4 digits, zero-padded).
 */
export function generateBuilderNumber(): string {
  return String(Math.floor(Math.random() * 10000)).padStart(4, "0");
}
