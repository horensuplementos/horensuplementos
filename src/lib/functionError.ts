import { FunctionsHttpError } from "@supabase/supabase-js";

// Read a failed function response once; the SDK message alone hides its cause.
export async function functionErrorMessage(error: unknown, fallback: string): Promise<string> {
  if (error instanceof FunctionsHttpError) {
    try {
      const body = await error.context.clone().json();
      const message = typeof body.error === "string" ? body.error : typeof body.message === "string" ? body.message : fallback;
      return typeof body.reference === "string" ? `${message} Referência: ${body.reference}` : message;
    } catch {
      return fallback;
    }
  }
  return error instanceof Error ? error.message : fallback;
}