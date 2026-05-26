import type { Layer, PageContent } from "./data";

/**
 * Count sentences in a text string.
 * Splits on `. `, `! `, `? ` or end-of-string after `.`, `!`, `?`.
 */
export function countSentences(text: string): number {
  if (!text.trim()) return 0;

  // Match sentence-ending punctuation followed by a space or end-of-string
  const matches = text.match(/[.!?](?:\s|$)/g);
  return matches ? matches.length : 0;
}

/**
 * Validate that all narratives across all layers are 2-5 sentences.
 * Throws with a descriptive message on failure.
 */
function validateNarratives(content: PageContent): void {
  for (const layer of content.layers) {
    for (const pillar of layer.pillars) {
      const count = countSentences(pillar.narrative);
      if (count < 2 || count > 5) {
        throw new Error(
          `Invalid narrative for layer "${layer.name}", pillar "${pillar.name}": ` +
            `expected 2-5 sentences, got ${count}.`
        );
      }
    }
  }
}

/**
 * Validate that all collapsed summaries are ≤2 sentences.
 * Throws with a descriptive message on failure.
 */
function validateCollapsedSummaries(content: PageContent): void {
  for (const layer of content.layers) {
    for (const pillar of layer.pillars) {
      const count = countSentences(pillar.collapsedSummary);
      if (count > 2) {
        throw new Error(
          `Invalid collapsed summary for layer "${layer.name}", pillar "${pillar.name}": ` +
            `expected ≤2 sentences, got ${count}.`
        );
      }
    }
  }
}

/**
 * Validate that all item lists have 3-7 entries.
 * Throws with a descriptive message on failure.
 */
function validateItemLists(content: PageContent): void {
  for (const layer of content.layers) {
    for (const pillar of layer.pillars) {
      const count = pillar.items.length;
      if (count < 3 || count > 7) {
        throw new Error(
          `Invalid item count for layer "${layer.name}", pillar "${pillar.name}": ` +
            `expected 3-7 items, got ${count}.`
        );
      }
    }
  }
}

/**
 * Validate that intro text is ≤300 characters and 1-3 sentences.
 * Throws with a descriptive message on failure.
 */
function validateIntroText(content: PageContent): void {
  const { introText } = content;

  if (introText.length > 300) {
    throw new Error(
      `Invalid intro text: expected ≤300 characters, got ${introText.length}.`
    );
  }

  const sentenceCount = countSentences(introText);
  if (sentenceCount < 1 || sentenceCount > 3) {
    throw new Error(
      `Invalid intro text: expected 1-3 sentences, got ${sentenceCount}.`
    );
  }
}

/**
 * Validate that the concluding statement references all three layer names:
 * "Guest Journey", "Enablers", and "Strategic Outcomes".
 * Throws with a descriptive message on failure.
 */
function validateConcludingStatement(content: PageContent): void {
  const { concludingStatement } = content;
  const requiredNames = ["Guest Journey", "Enablers", "Strategic Outcomes"];
  const missing = requiredNames.filter(
    (name) => !concludingStatement.includes(name)
  );

  if (missing.length > 0) {
    throw new Error(
      `Invalid concluding statement: missing references to ${missing.join(", ")}.`
    );
  }
}

/**
 * Validate that each narrative references the adjacent layer(s) by name.
 * - Guest Journey (index 0): must reference "Enablers"
 * - Enablers (index 1): must reference "Guest Journey" or "Strategic Outcomes"
 * - Strategic Outcomes (index 2): must reference "Enablers"
 * Throws with a descriptive message on failure.
 */
function validateNarrativeCrossReferences(content: PageContent): void {
  const layerNames = content.layers.map((l: Layer) => l.name);

  for (let i = 0; i < content.layers.length; i++) {
    const layer = content.layers[i];
    const adjacentNames: string[] = [];

    if (i > 0) adjacentNames.push(layerNames[i - 1]);
    if (i < content.layers.length - 1) adjacentNames.push(layerNames[i + 1]);

    for (const pillar of layer.pillars) {
      const referencesAdjacent = adjacentNames.some((name) =>
        pillar.narrative.includes(name)
      );

      if (!referencesAdjacent) {
        throw new Error(
          `Invalid narrative cross-reference for layer "${layer.name}", pillar "${pillar.name}": ` +
            `must reference at least one adjacent layer (${adjacentNames.join(" or ")}).`
        );
      }
    }
  }
}

/**
 * Validate all content constraints for a PageContent object.
 * Throws an Error with a descriptive message if any validation fails.
 *
 * Validates:
 * - Requirements 11.1: Intro text is 1-3 sentences, ≤300 characters
 * - Requirements 11.2: Transition blocks exist (structural, validated by types)
 * - Requirements 11.3: Narratives reference adjacent layers
 * - Requirements 11.4: Concluding statement references all three layer names
 * - Requirements 3.3, 4.4, 5.4, 6.4: Narratives are 2-5 sentences, items are 3-7
 */
export function validatePageContent(content: PageContent): void {
  validateNarratives(content);
  validateCollapsedSummaries(content);
  validateItemLists(content);
  validateIntroText(content);
  validateConcludingStatement(content);
  validateNarrativeCrossReferences(content);
}
