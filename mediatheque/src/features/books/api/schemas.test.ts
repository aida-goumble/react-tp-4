import { describe, expect, test } from "vitest";
import { z } from "zod";
import { BookInputSchema, isValidIsbn13 } from "./schemas";

describe("isValidIsbn13", () => {
  test("accepte un ISBN valide", () => {
    expect(isValidIsbn13("9782253063339")).toBe(true);
  });

  test("refuse une clé de contrôle fausse", () => {
    expect(isValidIsbn13("9782253063338")).toBe(false);
  });

  test("refuse un ISBN qui n'a pas 13 chiffres", () => {
    expect(isValidIsbn13("978225306333")).toBe(false);
  });
});

describe("BookInputSchema", () => {
  test("messages en français", () => {
    const result = BookInputSchema.safeParse({
      isbn: "123",
      title: " ",
      author: "",
      genre: "poesie",
    });
    expect(result.success).toBe(false);
    if (result.success) return;

    const errors = z.flattenError(result.error).fieldErrors;
    expect(errors.isbn).toContain("L'ISBN compte 13 chiffres");
    expect(errors.title).toContain("Titre obligatoire");
    expect(errors.author).toContain("Auteur obligatoire");
    expect(errors.genre).toContain("Genre inconnu");
    expect(errors.year).toContain("Année obligatoire");
  });

  test("clé de contrôle invalide", () => {
    const result = BookInputSchema.safeParse({
      isbn: "9782253063338",
      title: "Les Fourmis",
      author: "Bernard Werber",
      genre: "roman",
      year: 1991,
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(z.flattenError(result.error).fieldErrors.isbn).toContain(
      "Clé de contrôle invalide",
    );
  });
});
