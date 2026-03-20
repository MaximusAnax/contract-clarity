/**
 * Rough input budget for the model (chars). Keeps room for system prompt + JSON output under context limits.
 * ~25k tokens ≈ 100k chars; we stay conservative for GPT-4o-class models.
 */
export const MAX_ANALYSIS_DOCUMENT_CHARS = 80_000;
