import { NextResponse } from "next/server";

import { extractTextFromBuffer } from "@/lib/upload/extract-text";
import { validateUploadFile } from "@/lib/upload/validate-file";

export const runtime = "nodejs";

function kindFromName(name: string): "pdf" | "txt" | null {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (lower.endsWith(".txt")) return "txt";
  return null;
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid or empty form data." },
      { status: 400 }
    );
  }

  const entry = formData.get("file");
  if (!entry || !(entry instanceof File)) {
    return NextResponse.json(
      { error: "No file attached. Use the field name \"file\"." },
      { status: 400 }
    );
  }

  const invalid = validateUploadFile(entry);
  if (invalid) {
    return NextResponse.json({ error: invalid.message }, { status: invalid.status });
  }

  const kind = kindFromName(entry.name);
  if (!kind) {
    return NextResponse.json(
      { error: "Invalid file type. Only PDF and plain text (.txt) are allowed." },
      { status: 400 }
    );
  }

  try {
    const arrayBuffer = await entry.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const text = await extractTextFromBuffer(buffer, kind);
    return NextResponse.json({ text });
  } catch (err) {
    console.error("[api/upload] parse error", err);
    return NextResponse.json(
      {
        error:
          kind === "pdf"
            ? "Could not read this PDF. It may be corrupted or password-protected."
            : "Could not read this text file.",
      },
      { status: 422 }
    );
  }
}
