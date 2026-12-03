const KNOWN_SECTIONS = new Set([
  'SUMMARY',
  'EDUCATION',
  'TECHNICAL SKILLS',
  'PROJECTS',
  'HACKATHON ACHIEVEMENTS',
  'EXPERIENCE',
  'CERTIFICATIONS',
  'ACHIEVEMENTS',
]);

/**
 * Parses inline `**bold**` and `[label](url)` Markdown tokens into segments.
 */
export function parseInlineSegments(text) {
  const parts = [];
  const regex = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)]+)\))/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index), bold: false });
    }
    if (match[2]) {
      parts.push({ text: match[2], bold: true });
    } else if (match[3] && match[4]) {
      parts.push({ text: match[3], href: match[4], bold: false });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), bold: false });
  }

  return parts.length ? parts : [{ text, bold: false }];
}

/**
 * Parses `src/assets/resume.md` (supports Markdown `#`/`##`/`###`/`-`/`[text](url)` as well as
 * plain uppercase headings and `•` bullets) into a structured resume object.
 */
export function parseResumeMarkdown(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { name: '', contactLine: '', contactItems: [], sections: [] };
  }

  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd());

  let name = '';
  let contactLine = '';
  const sections = [];
  let currentSection = null;

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    if (!name) {
      name = trimmed.replace(/^#+\s*/, '');
      continue;
    }

    const plainHeadingCandidate = trimmed.replace(/:$/, '').toUpperCase();
    const isHeading =
      trimmed.startsWith('## ') || KNOWN_SECTIONS.has(plainHeadingCandidate);

    if (!contactLine && !isHeading) {
      contactLine = trimmed;
      continue;
    }

    if (isHeading) {
      const title = trimmed.replace(/^##\s*/, '').replace(/:$/, '').trim();
      currentSection = { title, blocks: [] };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      currentSection = { title: 'OVERVIEW', blocks: [] };
      sections.push(currentSection);
    }

    if (trimmed.startsWith('### ')) {
      const text = trimmed.replace(/^###\s*/, '').trim();
      currentSection.blocks.push({
        type: 'subheading',
        text,
        segments: parseInlineSegments(text),
      });
      continue;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || trimmed.startsWith('•')) {
      const content = trimmed.replace(/^[-*•]\s*/, '').trim();
      currentSection.blocks.push({
        type: 'bullet',
        text: content,
        segments: parseInlineSegments(content),
      });
      continue;
    }

    currentSection.blocks.push({
      type: 'paragraph',
      text: trimmed,
      segments: parseInlineSegments(trimmed),
    });
  }

  const contactItems = contactLine
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => ({
      raw: item,
      segments: parseInlineSegments(item),
    }));

  return {
    name,
    contactLine,
    contactItems,
    sections,
  };
}
