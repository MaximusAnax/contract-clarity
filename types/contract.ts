export interface ContractAnalysis {
  summary: {
    bottom_line: string;
    obligations: string[];
    termination_rules: string[];
  };
  red_flags: Array<{
    risk_level: "High" | "Moderate";
    title: string;
    original_quote: string;
    explanation: string;
  }>;
  jargon: Array<{
    term: string;
    definition: string;
  }>;
}
