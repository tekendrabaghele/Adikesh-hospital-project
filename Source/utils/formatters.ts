/**
 * ponytail: Basic string formatting is fast and predictable. 
 * AI-based grammar checking requires API calls (lag), dependencies, 
 * and fails on medical terminology. Add OpenAI/Gemini integration 
 * ONLY if throughput requirements and latency budgets explicitly allow it.
 */

export function formatName(name: string | null | undefined): string {
  if (!name) return '';
  return name
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\s+/g, ' '); // collapse multiple spaces
}

export function formatSentence(text: string | null | undefined): string {
  if (!text) return '';
  let trimmed = text.trim().replace(/\s+/g, ' ');
  if (!trimmed) return '';
  
  // Fix punctuation spacing: remove space before comma/period, add space after
  trimmed = trimmed.replace(/\s+([.,!?;:])/g, '$1');
  trimmed = trimmed.replace(/([.,!?;:])(?=[^\s.,!?;:])/g, '$1 ');
  
  // Fix orphaned "i" -> "I"
  trimmed = trimmed.replace(/\b[iI]\b/g, 'I');
  
  // Fix multiple punctuations (except ellipses)
  trimmed = trimmed.replace(/([,;:])\1+/g, '$1');

  // Capitalize first letter of string
  let capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  
  // Capitalize letter after period/exclamation/question mark
  capitalized = capitalized.replace(/([.!?])\s+([a-z])/g, (match, p1, p2) => {
    return p1 + ' ' + p2.toUpperCase();
  });

  // Ensure it ends with punctuation if missing (for sentences, not abbreviations)
  if (!/[.!?]$/.test(capitalized) && capitalized.length > 3) {
    return capitalized + '.';
  }
  return capitalized;
}

export function formatBio(text: string | null | undefined): string {
  if (!text) return '';
  // Split by newlines, format each paragraph/sentence roughly
  return text
    .split('\n')
    .map(p => formatSentence(p))
    .filter(Boolean)
    .join('\n');
}
