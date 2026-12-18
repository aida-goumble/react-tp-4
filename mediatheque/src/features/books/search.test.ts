import { describe, expect, test } from "vitest";
import { parseCatalogSearch } from "./search";

describe("parseCatalogSearch", () => {
  test("URL vide : valeurs par défaut", () => {
    expect(parseCatalogSearch(new URLSearchParams())).toEqual({
      q: "",
      genre: "tous",
      sort: "title",
      page: 1,
    });
  });

  test("valeurs invalides : valeurs par défaut", () => {
    const params = new URLSearchParams("genre=poesie&page=-3&sort=prix");
    expect(parseCatalogSearch(params)).toEqual({
      q: "",
      genre: "tous",
      sort: "title",
      page: 1,
    });
  });

  test("conversion de page", () => {
    const params = new URLSearchParams("page=2&genre=sf&q=dune");
    expect(parseCatalogSearch(params)).toEqual({
      q: "dune",
      genre: "sf",
      sort: "title",
      page: 2,
    });
  });
});
