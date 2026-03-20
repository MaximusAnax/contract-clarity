import type { ContractAnalysis } from "@/types/contract";

export const CONTRACT_SESSION_STORAGE_KEY = "contractclarity:lastSession";

export type ContractSessionPayload = {
  documentName: string;
  documentText: string;
  analysis: ContractAnalysis;
  savedAt: number;
};

export function saveContractSession(payload: ContractSessionPayload): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(
      CONTRACT_SESSION_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    throw new Error(
      "Could not save results (storage full or unavailable). Try a smaller document."
    );
  }
}

export function loadContractSession(): ContractSessionPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CONTRACT_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ContractSessionPayload;
    if (
      !parsed ||
      typeof parsed.documentName !== "string" ||
      typeof parsed.documentText !== "string" ||
      !parsed.analysis ||
      typeof parsed.analysis !== "object"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
