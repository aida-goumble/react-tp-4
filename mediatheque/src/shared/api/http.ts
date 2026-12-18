import { z } from "zod";

export class HttpError extends Error {
  status: number;
  code: string | undefined;

  constructor(status: number, code: string | undefined) {
    super(`Erreur HTTP ${status}`);
    this.status = status;
    this.code = code;
  }
}

const ErrorBodySchema = z.object({ error: z.string() });

export async function http<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });

  const text = await response.text();
  const body: unknown = text === "" ? undefined : JSON.parse(text);

  if (!response.ok) {
    const errorBody = ErrorBodySchema.safeParse(body);
    throw new HttpError(
      response.status,
      errorBody.success ? errorBody.data.error : undefined,
    );
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    console.error(z.prettifyError(result.error));
    throw new Error("Réponse inattendue du serveur");
  }
  return result.data;
}
