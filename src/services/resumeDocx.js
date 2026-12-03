const encoder = new TextEncoder();

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let j = 0; j < 8; j += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createStoredZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = encoder.encode(entry.content);
    const crc = crc32(dataBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // STORED (no compression)
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Uint8Array([
    ...localParts.flatMap((u) => Array.from(u)),
    ...centralParts.flatMap((u) => Array.from(u)),
    ...Array.from(eocd),
  ]);
}

function runXml(text, { bold = false, italic = false, size = 20, color = '1F2937' } = {}) {
  const b = bold ? '<w:b/>' : '';
  const i = italic ? '<w:i/>' : '';
  return `<w:r><w:rPr>${b}${i}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`;
}

function paragraphXml(runs, { align = 'left', before = 0, after = 50, bottomBorder = false, leftIndent = 0 } = {}) {
  const borderXml = bottomBorder
    ? '<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="3" w:color="0F172A"/></w:pBdr>'
    : '';
  const indXml = leftIndent ? `<w:ind w:left="${leftIndent}"/>` : '';
  return `<w:p><w:pPr><w:jc w:val="${align}"/><w:spacing w:before="${before}" w:after="${after}"/>${borderXml}${indXml}</w:pPr>${runs.join('')}</w:p>`;
}

function buildDocumentXml(parsedResume) {
  const paragraphs = [];

  paragraphs.push(
    paragraphXml([runXml(parsedResume.name, { bold: true, size: 34, color: '0F172A' })], {
      align: 'center',
      after: 40,
    })
  );

  if (parsedResume.contactItems?.length) {
    const contactRuns = [];
    parsedResume.contactItems.forEach((item, idx) => {
      if (idx > 0) {
        contactRuns.push(runXml('  |  ', { size: 18, color: '9CA3AF' }));
      }
      item.segments.forEach((seg) => {
        contactRuns.push(
          runXml(seg.text, {
            size: 18,
            color: seg.href ? '0E7490' : '4B5563',
          })
        );
      });
    });
    paragraphs.push(paragraphXml(contactRuns, { align: 'center', after: 100 }));
  }

  for (const section of parsedResume.sections) {
    paragraphs.push(
      paragraphXml([runXml(section.title.toUpperCase(), { bold: true, size: 22, color: '0F172A' })], {
        before: 130,
        after: 55,
        bottomBorder: true,
      })
    );

    for (const block of section.blocks) {
      if (block.type === 'subheading') {
        const [titlePart, ...metaParts] = block.text.split('|');
        const runs = [runXml(titlePart.trim(), { bold: true, size: 20, color: '111827' })];
        if (metaParts.length) {
          const cleanMeta = metaParts
            .map((m) => m.trim().replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1'))
            .join('  |  ');
          runs.push(
            runXml(`  |  ${cleanMeta}`, {
              italic: true,
              size: 18,
              color: '0E7490',
            })
          );
        }
        paragraphs.push(paragraphXml(runs, { before: 55, after: 25 }));
      } else if (block.type === 'bullet') {
        const runs = [runXml('•  ', { bold: true, size: 19, color: '0E7490' })];
        for (const seg of block.segments) {
          runs.push(
            runXml(seg.text, {
              bold: seg.bold,
              size: 19,
              color: seg.href ? '0E7490' : seg.bold ? '111827' : '374151',
            })
          );
        }
        paragraphs.push(paragraphXml(runs, { after: 35, leftIndent: 240 }));
      } else {
        const runs = block.segments.map((seg) =>
          runXml(seg.text, {
            bold: seg.bold,
            size: 19,
            color: seg.href ? '0E7490' : seg.bold ? '111827' : '374151',
          })
        );
        paragraphs.push(paragraphXml(runs, { after: 45 }));
      }
    }
  }

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphs.join('')}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="720" w:right="840" w:bottom="720" w:left="840"/>
    </w:sectPr>
  </w:body>
</w:document>`;
}

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

const ROOT_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const DOC_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="20"/>
        <w:szCs w:val="20"/>
        <w:color w:val="1F2937"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`;

/**
 * Generates a valid Word (.docx) Blob directly from parsed `src/assets/resume.md`.
 */
export function buildResumeDocxBytes(parsedResume) {
  return createStoredZip([
    { name: '[Content_Types].xml', content: CONTENT_TYPES },
    { name: '_rels/.rels', content: ROOT_RELS },
    { name: 'word/_rels/document.xml.rels', content: DOC_RELS },
    { name: 'word/styles.xml', content: STYLES_XML },
    { name: 'word/document.xml', content: buildDocumentXml(parsedResume) },
  ]);
}

export function downloadResumeDocx(parsedResume, filename = 'Satyam_Mondal_Resume.docx') {
  const bytes = buildResumeDocxBytes(parsedResume);
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
