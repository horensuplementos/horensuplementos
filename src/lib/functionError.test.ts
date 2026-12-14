import { describe, expect, it } from "vitest";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { functionErrorMessage } from "./functionError";

describe("functionErrorMessage", () => {
  it("reads the actual server rejection instead of the SDK's generic error", async () => {
    const error = new FunctionsHttpError(new Response(JSON.stringify({ error: "Estoque insuficiente", reference: "check-1" }), { status: 500 }));
    expect(await functionErrorMessage(error, "Falha")).toBe("Estoque insuficiente Referência: check-1");
  });
  it("keeps a safe fallback for an unreadable response", async () => {
    expect(await functionErrorMessage(new FunctionsHttpError(new Response("not json")), "Falha")).toBe("Falha");
  });
});