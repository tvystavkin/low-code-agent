/**
 * Extract JSON config from LLM response text.
 * Tries ```json ... ``` blocks first, then raw JSON.
 */
export function extractJsonFromResponse(text: string): string | null {
  // Try ```json ... ``` blocks
  const codeBlockPattern = /```json\s*([\s\S]*?)```/g;
  let match: RegExpExecArray | null;

  while ((match = codeBlockPattern.exec(text)) !== null) {
    const candidate = match[1].trim();
    try {
      const parsed = JSON.parse(candidate);
      if (
        typeof parsed === "object" &&
        parsed !== null &&
        ("sources" in parsed || "actions" in parsed || "layouts" in parsed || "pages" in parsed)
      ) {
        return candidate;
      }
    } catch {
      continue;
    }
  }

  // Fallback: find raw JSON object
  const bracePattern = /\{[\s\S]*\}/g;
  while ((match = bracePattern.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[0]);
      if (
        typeof parsed === "object" &&
        parsed !== null &&
        ("sources" in parsed || "actions" in parsed || "layouts" in parsed || "pages" in parsed)
      ) {
        return match[0];
      }
    } catch {
      continue;
    }
  }

  return null;
}
