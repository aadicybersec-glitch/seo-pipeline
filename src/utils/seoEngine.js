// Advanced SEO Real-Time Audit, E-E-A-T Checker, and Readability Engine

export function runSeoAudit(content, { title, metaDesc, primaryKeyword, secondaries = [], semantics = [] }) {
  const text = content || "";
  const cleanText = text.replace(/[#*`_[\]()\-+]/g, " "); // Strip markdown characters
  const words = cleanText.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;

  // 1. Heading Analysis
  const h2Count = (text.match(/^##\s/gm) || []).length;
  const h3Count = (text.match(/^###\s/gm) || []).length;
  const h1Count = (text.match(/^#\s/gm) || []).length;

  // 2. Keyword Density
  const keywordStats = {};
  if (primaryKeyword) {
    const regex = new RegExp(`\\b${primaryKeyword.toLowerCase()}\\b`, "gi");
    const matches = cleanText.match(regex) || [];
    const count = matches.length;
    const density = wordCount > 0 ? ((count / wordCount) * 100).toFixed(2) : 0;
    keywordStats.primary = { count, density: parseFloat(density) };
  } else {
    keywordStats.primary = { count: 0, density: 0 };
  }

  // Secondaries and Semantics count
  keywordStats.secondaries = secondaries.map(kw => {
    const regex = new RegExp(`\\b${kw.toLowerCase()}\\b`, "gi");
    const count = (cleanText.match(regex) || []).length;
    return { term: kw, count };
  });

  keywordStats.semantics = semantics.map(kw => {
    const regex = new RegExp(`\\b${kw.toLowerCase()}\\b`, "gi");
    const count = (cleanText.match(regex) || []).length;
    return { term: kw, count };
  });

  // 3. Readability & Sentence Length
  const sentences = text.split(/[.!?]+/gm).filter(s => s.trim().length > 0);
  const sentenceCount = sentences.length;
  const avgSentenceLength = sentenceCount > 0 ? (wordCount / sentenceCount) : 0;

  // Simple Flesch Reading Ease approximation
  // Let's count multi-syllable complex words (words longer than 7 characters)
  const complexWords = words.filter(w => w.length > 7).length;
  const pctComplexWords = wordCount > 0 ? (complexWords / wordCount) * 100 : 0;
  // Index formula: higher means easier to read (0 to 100)
  let readabilityScore = Math.round(206.835 - (1.015 * avgSentenceLength) - (0.846 * pctComplexWords));
  readabilityScore = Math.max(0, Math.min(100, readabilityScore));

  // Determine difficulty band
  let readabilityGrade = "Hard to Read";
  if (readabilityScore > 75) readabilityGrade = "Easy (Beginner)";
  else if (readabilityScore > 50) readabilityGrade = "Standard (Standard Business)";
  else if (readabilityScore > 30) readabilityGrade = "Fairly Difficult";

  // 4. Checklist Audits
  const checklist = [];

  // Title Audit
  const tLength = (title || "").length;
  if (tLength === 0) {
    checklist.push({ id: "title_missing", type: "critical", label: "H1 / SEO Title is missing", status: "fail" });
  } else if (tLength < 40) {
    checklist.push({ id: "title_short", type: "warning", label: `SEO Title is short (${tLength} chars). Aim for 50-60.`, status: "warning" });
  } else if (tLength > 65) {
    checklist.push({ id: "title_long", type: "warning", label: `SEO Title is too long (${tLength} chars). Max 65.`, status: "warning" });
  } else {
    checklist.push({ id: "title_ok", type: "info", label: `SEO Title length is optimal (${tLength} chars)`, status: "pass" });
  }

  // Meta Description Audit
  const mLength = (metaDesc || "").length;
  if (mLength === 0) {
    checklist.push({ id: "meta_missing", type: "critical", label: "Meta description is missing", status: "fail" });
  } else if (mLength < 120) {
    checklist.push({ id: "meta_short", type: "warning", label: `Meta description is short (${mLength} chars). Aim for 140-160.`, status: "warning" });
  } else if (mLength > 165) {
    checklist.push({ id: "meta_long", type: "warning", label: `Meta description is long (${mLength} chars). Max 165.`, status: "warning" });
  } else {
    checklist.push({ id: "meta_ok", type: "info", label: `Meta description length is optimal (${mLength} chars)`, status: "pass" });
  }

  // Content Length Audit
  if (wordCount === 0) {
    checklist.push({ id: "word_empty", type: "critical", label: "Article content is empty", status: "fail" });
  } else if (wordCount < 800) {
    checklist.push({ id: "word_thin", type: "warning", label: `Thin content warning (${wordCount} words). Aim for 1200+ for compliance topics.`, status: "warning" });
  } else if (wordCount < 1500) {
    checklist.push({ id: "word_good", type: "info", label: `Good article length (${wordCount} words)`, status: "pass" });
  } else {
    checklist.push({ id: "word_excellent", type: "info", label: `Excellent deep-dive length (${wordCount} words)`, status: "pass" });
  }

  // Heading Hierarchy
  if (h1Count > 1) {
    checklist.push({ id: "h1_multiple", type: "warning", label: `Multiple H1 tags (${h1Count}) found. Keep only one H1.`, status: "warning" });
  }
  if (h2Count < 3) {
    checklist.push({ id: "h2_thin", type: "warning", label: `Too few subheadings (${h2Count} H2s). Add more structural H2 blocks.`, status: "warning" });
  } else {
    checklist.push({ id: "h2_ok", type: "info", label: `Great heading hierarchy (${h2Count} H2 tags)`, status: "pass" });
  }

  // Keyword Presence
  if (primaryKeyword) {
    const lowerText = cleanText.toLowerCase();
    const pk = primaryKeyword.toLowerCase();
    const firstParagraph = lowerText.split("\n")[0] || "";
    
    // Check in first paragraph (100 words approx)
    const inIntro = firstParagraph.includes(pk) || lowerText.substring(0, 400).includes(pk);
    if (!inIntro) {
      checklist.push({ id: "pk_intro_missing", type: "warning", label: `Primary keyword not found in the first 100 words.`, status: "warning" });
    } else {
      checklist.push({ id: "pk_intro_ok", type: "info", label: `Primary keyword is introduced in the first 100 words`, status: "pass" });
    }

    // Check density
    const dVal = keywordStats.primary.density;
    if (dVal === 0) {
      checklist.push({ id: "pk_missing", type: "critical", label: `Primary keyword "${primaryKeyword}" is missing from body`, status: "fail" });
    } else if (dVal < 0.5) {
      checklist.push({ id: "pk_density_low", type: "warning", label: `Low keyword density (${dVal}%). Mention it slightly more often.`, status: "warning" });
    } else if (dVal > 2.5) {
      checklist.push({ id: "pk_density_high", type: "warning", label: `Keyword stuffing warning! Density is ${dVal}%. Reduce counts.`, status: "warning" });
    } else {
      checklist.push({ id: "pk_density_ok", type: "info", label: `Optimal primary keyword density (${dVal}%)`, status: "pass" });
    }
  }

  // Structural items
  const hasTables = text.includes("|") && text.includes("---");
  if (!hasTables) {
    checklist.push({ id: "struct_tables", type: "warning", label: "No tables found. Add a document or pricing table to build E-E-A-T.", status: "warning" });
  } else {
    checklist.push({ id: "struct_tables_ok", type: "info", label: "Tables present for structured comparison data", status: "pass" });
  }

  const hasFaq = text.toLowerCase().includes("faq") || text.toLowerCase().includes("question") || text.toLowerCase().includes("schema");
  if (!hasFaq) {
    checklist.push({ id: "struct_faq", type: "warning", label: "No FAQ section detected. Add FAQ schema blocks for Rich Snippets.", status: "warning" });
  } else {
    checklist.push({ id: "struct_faq_ok", type: "info", label: "FAQ blocks present to target 'People Also Ask'", status: "pass" });
  }

  // 5. NEW: E-E-A-T External Link Backing
  const hasExternalCitations = text.includes("http://") || text.includes("https://");
  const isGovernmentBacked = text.includes(".gov.in") || text.includes(".nic.in") || text.includes("mca.gov.in") || text.includes("gst.gov.in");
  
  if (!hasExternalCitations) {
    checklist.push({ id: "eeat_external", type: "warning", label: "No external authority citations. Add outbound links to verify your claims.", status: "warning" });
  } else if (!isGovernmentBacked) {
    checklist.push({ id: "eeat_external_gov", type: "info", label: "Citations present, but no official government portals (.gov.in) linked.", status: "warning" });
  } else {
    checklist.push({ id: "eeat_external_ok", type: "info", label: "Excellent E-E-A-T reference citations to official government portals", status: "pass" });
  }

  // 6. NEW: Internal Linking Scan
  const hasInternalAnchors = text.includes("(/") || text.includes("href=\"/");
  if (!hasInternalAnchors) {
    checklist.push({ id: "seo_internal", type: "warning", label: "No internal links. Interlink supporting pages or services to spread link equity.", status: "warning" });
  } else {
    checklist.push({ id: "seo_internal_ok", type: "info", label: "Internal contextual links are actively mapped in text", status: "pass" });
  }

  // 7. NEW: Mobile Scan Paragraph Length Auditor
  const longSentences = sentences.filter(s => s.split(/\s+/).length > 25).length;
  if (longSentences > 4) {
    checklist.push({ id: "read_mobile", type: "warning", label: `${longSentences} excessively long sentences detected. Shorten paragraphs for mobile readability.`, status: "warning" });
  } else {
    checklist.push({ id: "read_mobile_ok", type: "info", label: "Optimized paragraph structure for standard mobile devices", status: "pass" });
  }

  // 8. NEW: Image Alt tags presence check
  const hasImageTags = text.includes("![") && text.includes("]");
  if (!hasImageTags) {
    checklist.push({ id: "seo_image_alt", type: "info", label: "No inline images or image placement blocks detected. Account for Image Search SEO.", status: "warning" });
  } else {
    checklist.push({ id: "seo_image_alt_ok", type: "info", label: "Image placeholding structures with ALT texts are accounted for", status: "pass" });
  }

  // Calculate final score with expanded checklist weighting
  let score = 100;
  checklist.forEach(chk => {
    if (chk.status === "fail") {
      if (chk.type === "critical") score -= 12;
      else score -= 8;
    } else if (chk.status === "warning") {
      score -= 4;
    }
  });

  score = Math.max(10, Math.min(100, score));

  return {
    wordCount,
    h2Count,
    h3Count,
    readabilityScore,
    readabilityGrade,
    keywordStats,
    checklist,
    score
  };
}
