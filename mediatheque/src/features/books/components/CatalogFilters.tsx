import { GENRES, GENRE_LABELS } from "../api/schemas";
import type { CatalogSearch } from "../search";

export function CatalogFilters({
  search,
  onChange,
}: {
  search: CatalogSearch;
  onChange: (
    changes: Partial<Record<keyof CatalogSearch, string>>,
    options?: { replace?: boolean },
  ) => void;
}) {
  return (
    <div className="flex flex-wrap gap-4">
      <label>
        Titre{" "}
        <input
          type="search"
          className="rounded border px-2 py-1"
          value={search.q}
          onChange={(event) =>
            onChange({ q: event.target.value, page: "1" }, { replace: true })
          }
        />
      </label>

      <label>
        Genre{" "}
        <select
          className="rounded border px-2 py-1"
          value={search.genre}
          onChange={(event) =>
            onChange({ genre: event.target.value, page: "1" })
          }
        >
          <option value="tous">Tous les genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Tri{" "}
        <select
          className="rounded border px-2 py-1"
          value={search.sort}
          onChange={(event) => onChange({ sort: event.target.value, page: "1" })}
        >
          <option value="title">Titre (A → Z)</option>
          <option value="-year">Plus récents</option>
        </select>
      </label>
    </div>
  );
}
