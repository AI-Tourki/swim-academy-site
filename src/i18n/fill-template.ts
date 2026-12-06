// Kept apart from get-dictionary.ts on purpose: client components import this,
// and importing get-dictionary there would ship both dictionaries to the browser.
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
