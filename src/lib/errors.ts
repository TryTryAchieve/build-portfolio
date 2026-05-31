import type { ActionResult, FieldErrors } from "@/types";

export function formatZodError(error: unknown): ActionResult {
  if (
    error &&
    typeof error === "object" &&
    "issues" in error &&
    Array.isArray((error as { issues: unknown[] }).issues)
  ) {
    const zodError = error as { issues: Array<{ path: (string | number)[]; message: string }> };
    const fieldErrors: FieldErrors = {};
    let firstMessage = "";

    for (const issue of zodError.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
      if (!firstMessage) {
        firstMessage = issue.message;
      }
    }

    return {
      success: false,
      error: firstMessage || "Validation failed",
      fieldErrors,
    };
  }

  const message = error instanceof Error ? error.message : "An unexpected error occurred";
  return { success: false, error: message };
}
