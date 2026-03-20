/** MVP limit — validated server-side on every upload. */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [".pdf", ".txt"] as const;

export type FileValidationError = {
  status: number;
  message: string;
};

function extensionOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

export function validateUploadFile(file: File): FileValidationError | null {
  if (!file || file.size === 0) {
    return { status: 400, message: "No file uploaded or file is empty." };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      status: 413,
      message: `File exceeds the maximum size of ${MAX_UPLOAD_BYTES / (1024 * 1024)} MB.`,
    };
  }

  const ext = extensionOf(file.name);
  const extOk = (ALLOWED_EXTENSIONS as readonly string[]).includes(ext);
  if (!extOk) {
    return {
      status: 400,
      message: "Invalid file type. Only PDF and plain text (.txt) are allowed.",
    };
  }

  const type = (file.type || "").toLowerCase().trim();
  if (type) {
    if (ext === ".pdf") {
      const ok =
        type === "application/pdf" || type === "application/octet-stream";
      if (!ok) {
        return {
          status: 400,
          message: "PDF uploads must use a PDF content type.",
        };
      }
    }
    if (ext === ".txt" && !type.startsWith("text/plain")) {
      return {
        status: 400,
        message: "Text uploads must use a plain text content type.",
      };
    }
  }

  return null;
}
