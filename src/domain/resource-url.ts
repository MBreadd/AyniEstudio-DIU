export function getResourceUrl(value: string | undefined): string | null {
  const input = value?.trim();
  if (!input || !/^https?:\/\/[^/?#\s\\]/i.test(input) || /[\s\\]/.test(input)) return null;

  try {
    const parsed = new URL(input.replace(/^https?:/i, (scheme) => scheme.toLowerCase()));
    return parsed.hostname ? parsed.href : null;
  } catch {
    return null;
  }
}
