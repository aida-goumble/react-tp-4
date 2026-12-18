import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { Panel } from "@/shared/ui/Panel";
import { Spinner } from "@/shared/ui/Spinner";
import { ErrorView } from "@/shared/ui/ErrorView";
import { bookQueries } from "../api/queries";
import { BookGrid } from "../components/BookGrid";
import { CatalogFilters } from "../components/CatalogFilters";
import { Pagination } from "../components/Pagination";
import {
  DEFAULT_PARAMS,
  parseCatalogSearch,
  type CatalogSearch,
} from "../search";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);
  const { data, isPending, isError, refetch, isPlaceholderData } = useQuery(
    bookQueries.list(search),
  );

  function changeSearch(
    changes: Partial<Record<keyof CatalogSearch, string>>,
    { replace = false }: { replace?: boolean } = {},
  ) {
    setParams(
      (prev) => {
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "" || value === DEFAULT_PARAMS[key]) {
            prev.delete(key);
          } else {
            prev.set(key, value);
          }
        }
        return prev;
      },
      { replace },
    );
  }

  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />

      {isPending && <Spinner />}

      {isError && (
        <ErrorView
          message="Le catalogue n'a pas pu être chargé."
          onRetry={() => refetch()}
        />
      )}

      {data && (
        <>
          <p>{`${data.items} livre${data.items > 1 ? "s" : ""}`}</p>
          <div className={isPlaceholderData ? "opacity-50" : ""}>
            <BookGrid books={data.data} />
          </div>
          <Pagination
            page={search.page}
            pages={data.pages}
            onChange={(page) => changeSearch({ page: String(page) })}
          />
        </>
      )}
    </Panel>
  );
}
