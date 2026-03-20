import { PDFParse } from "pdf-parse";

export async function extractTextFromBuffer(
  buffer: Buffer,
  kind: "pdf" | "txt"
): Promise<string> {
  if (kind === "txt") {
    return buffer.toString("utf8");
  }

  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    return result.text ?? "";
  } finally {
    await parser.destroy();
  }
}
