/**
 * Light cleanup for PDF/TXT extraction: strip common page markers and tidy blank lines.
 */
export function cleanExtractedText(text: string): string {
  let t = text.replace(/\r\n/g, "\n");

  // "Page 3 of 10" (full line)
  t = t.replace(/^\s*page\s+\d+\s+of\s+\d+\s*$/gim, "");

  // "Page 12" (full line)
  t = t.replace(/^\s*page\s+\d+\s*$/gim, "");

  // "— 7 —" / "- 7 -" style folios
  t = t.replace(/^\s*[—–-]\s*\d{1,4}\s*[—–-]\s*$/gm, "");

  // Standalone 1–4 digit page numbers on their own line (common PDF footer)
  t = t.replace(/^\s*\d{1,4}\s*$/gm, "");

  // Collapse runs of blank lines (keep paragraph breaks)
  t = t.replace(/\n{3,}/g, "\n\n");

  return t.trim();
}
