import { useState } from "react";
import { Link } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/shared/ui/button";
import type { Book } from "../api/schemas";
import { bookQueries } from "../api/queries";
import { GenreBadge } from "./GenreBadge";
import { Availability } from "./Availability";

export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();

  function prefetch() {
    queryClient.prefetchQuery(bookQueries.detail(book.id));
  }

  return (
    <article className="grid gap-2 rounded-xl border p-4">
      <h2>{book.title}</h2>
      <GenreBadge genre={book.genre} />
      <p>{book.author}</p>
      <Availability book={book} />

      <Link
        to={`/catalogue/${book.id}`}
        onMouseEnter={prefetch}
        onFocus={prefetch}
      >
        Voir la fiche
      </Link>

      <Button
        aria-expanded={showDetails}
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Moins d'infos" : "Plus d'infos"}
      </Button>

      {showDetails && (
        <dl>
          <dt>Année</dt>
          <dd>{book.year}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
        </dl>
      )}
    </article>
  );
}
