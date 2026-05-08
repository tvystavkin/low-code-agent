import { useMemo } from "react";
import { ZodError } from "zod";
import { lowCodeConfigSchema } from "../schemas/lowCodeConfig";
import type { TLowCodeConfig } from "../types";

export type ValidationResult =
  | { isValid: true; data: TLowCodeConfig; errors: null }
  | { isValid: false; data: null; errors: ZodError };

export function useConfigValidation(jsonString: string | null): ValidationResult | null {
  return useMemo(() => {
    if (!jsonString) return null;

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonString);
    } catch {
      return {
        isValid: false,
        data: null,
        errors: new ZodError([
          {
            code: "custom",
            path: [],
            message: "Invalid JSON: failed to parse",
          },
        ]),
      };
    }

    const result = lowCodeConfigSchema.safeParse(parsed);

    if (result.success) {
      return { isValid: true, data: result.data as TLowCodeConfig, errors: null };
    }

    return { isValid: false, data: null, errors: result.error };
  }, [jsonString]);
}
