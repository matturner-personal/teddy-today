function sentenceFragment(response: string): string {
  const normalized = response.trim().replace(/\s+/g, " ");
  const withoutLead = normalized.replace(/^(he|she|they|teddy)\s+/i, "");
  const fragment = withoutLead.length < normalized.length ? withoutLead : normalized;
  const withoutTrailingPunctuation = fragment.replace(/[.!?]+$/g, "");

  return withoutTrailingPunctuation.charAt(0).toUpperCase() + withoutTrailingPunctuation.slice(1);
}

export function createMemoryExcerpt(response: string, maxLength = 42): string {
  const fragment = sentenceFragment(response);

  if (fragment.length <= maxLength) {
    return fragment;
  }

  const slice = fragment.slice(0, maxLength + 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cutPoint = lastSpace > 24 ? lastSpace : maxLength;
  const excerpt = fragment.slice(0, cutPoint).trim().replace(/[,.!?;:]+$/g, "");

  return `${excerpt}...`;
}
