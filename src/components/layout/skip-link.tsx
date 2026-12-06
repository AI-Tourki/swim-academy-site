// First thing a keyboard user reaches: jumps past the header to <main id="main">.
// Invisible until focused.
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
    >
      {label}
    </a>
  );
}
