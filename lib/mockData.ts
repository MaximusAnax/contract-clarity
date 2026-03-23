import type { ContractAnalysis } from "@/types/contract";

/** Sample extracted text aligned with the mock analysis (layout review only). */
export const MOCK_DOCUMENT_TEXT = `RESIDENTIAL LEASE AGREEMENT

This Lease is entered into between Landlord and Tenant for the premises located at the address stated above, for a term of twelve (12) months.

RENT AND UTILITIES. Tenant shall pay monthly rent in the amount of Two Thousand Dollars ($2,000.00), due on the first day of each calendar month. Tenant shall be responsible for all utility costs including water, electric, and internet. A late fee of One Hundred Dollars ($100.00) shall apply if rent is not received by the fifth day of the month.

MAINTENANCE. Tenant shall be responsible for all repairs and maintenance of the premises, regardless of fault.

RENEWAL. Lease shall automatically renew for an additional 12-month term unless written notice is provided 90 days prior to expiration.

TERMINATION. Tenant shall provide not less than sixty (60) days written notice prior to vacating. Early termination shall result in a penalty equal to two (2) months' rent.

[Mock document text for layout review — Phase 3.]`;

export const MOCK_CONTRACT_ANALYSIS: ContractAnalysis = {
  summary: {
    bottom_line:
      "This is a standard 12-month residential lease agreement, but it heavily favors the landlord regarding maintenance costs.",
    obligations: [
      "Pay $2,000 rent by the 1st of every month.",
      "Cover all utility costs (water, electric, internet).",
      "Pay a late fee of $100 if rent is received after the 5th.",
    ],
    termination_rules: [
      "Requires 60 days written notice before moving out.",
      "Breaking the lease early results in a penalty of two months' rent.",
    ],
  },
  red_flags: [
    {
      risk_level: "High",
      title: "Uncapped Maintenance Liability",
      original_quote:
        "Tenant shall be responsible for all repairs and maintenance of the premises, regardless of fault.",
      explanation:
        "This is highly unusual. You could be forced to pay for major structural repairs (like a broken HVAC or roof leak) even if you didn't cause the damage.",
    },
    {
      risk_level: "Moderate",
      title: "Automatic Renewal",
      original_quote:
        "Lease shall automatically renew for an additional 12-month term unless written notice is provided 90 days prior to expiration.",
      explanation:
        "You have a very early deadline (3 months before your lease ends) to decide if you want to stay. If you forget, you are locked in for another year.",
    },
  ],
  jargon: [
    {
      term: "Joint and Several Liability",
      definition:
        "If your roommate doesn't pay their share of the rent, the landlord can legally demand the full amount from you alone.",
    },
    {
      term: "Indemnification",
      definition:
        "You agree to protect the landlord from financial loss or lawsuits if someone gets hurt in your apartment.",
    },
  ],
};
