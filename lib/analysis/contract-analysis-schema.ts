import { z } from "zod";

/** Zod schema aligned with `ContractAnalysis` for `generateObject`. */
export const contractAnalysisSchema = z.object({
  summary: z.object({
    bottom_line: z.string(),
    obligations: z.array(z.string()),
    termination_rules: z.array(z.string()),
  }),
  red_flags: z.array(
    z.object({
      risk_level: z.enum(["High", "Moderate"]),
      title: z.string(),
      original_quote: z.string(),
      explanation: z.string(),
    })
  ),
  jargon: z
    .array(
      z.object({
        term: z.string(),
        definition: z.string(),
      })
    )
    .min(2)
    .max(5),
});

export type ContractAnalysisGenerated = z.infer<typeof contractAnalysisSchema>;
