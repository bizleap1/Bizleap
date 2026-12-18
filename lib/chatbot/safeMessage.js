/**
 * Pure React-safe message parser for BizleapChatbot.
 * Never constructs raw HTML strings or uses dangerouslySetInnerHTML.
 * Only allows valid http:// and https:// URLs.
 */

export function isSafeHttpUrl(rawUrl) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || /[\u0000-\u001f\u007f<>`"']/.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      Boolean(parsed.hostname) &&
      parsed.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

function tokenizeInline(line) {
  const segments = [];
  // Matches markdown links [label](url), raw http(s) URLs, or **bold** spans safely without HTML evaluation.
  const tokenPattern =
    /\[([^\]]+)\]\s*\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>\])"']+)|\*\*([^*\n]+)\*\*/gi;

  let lastIndex = 0;
  let match;
  while ((match = tokenPattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", content: line.slice(lastIndex, match.index) });
    }

    const [, mdLabel, mdUrl, rawUrl, boldText] = match;
    if (mdLabel && mdUrl) {
      if (isSafeHttpUrl(mdUrl)) {
        segments.push({ type: "link", label: mdLabel, href: mdUrl });
      } else {
        segments.push({ type: "text", content: mdLabel });
      }
    } else if (rawUrl) {
      const cleaned = rawUrl.replace(/[.,;!?]+$/, "");
      const trailing = rawUrl.slice(cleaned.length);
      if (isSafeHttpUrl(cleaned)) {
        segments.push({ type: "link", label: cleaned, href: cleaned });
      } else {
        segments.push({ type: "text", content: rawUrl });
      }
      if (trailing) {
        segments.push({ type: "text", content: trailing });
      }
    } else if (boldText) {
      segments.push({ type: "bold", content: boldText });
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    segments.push({ type: "text", content: line.slice(lastIndex) });
  }

  return segments;
}

/**
 * Splits chat text into safe React-renderable lines and inline segments.
 * Arbitrary HTML tags (<script>, <img onerror=...>, etc.) stay strictly plain text.
 */
export function parseSafeMessageLines(rawText) {
  const text = typeof rawText === "string" ? rawText : String(rawText ?? "");
  return text.split(/\r?\n/).map((line) => tokenizeInline(line));
}
