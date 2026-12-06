import type { Locale } from "./config";
import { ar } from "./dictionaries/ar";
import { en, type Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

// Only Server Components call this, so neither dictionary ships in client JS.
// Client components receive the slice they need as props.
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
