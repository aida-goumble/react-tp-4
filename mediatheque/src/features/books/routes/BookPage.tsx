import { Link, useLocation, useParams } from "react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth";
import { HttpError } from "@/shared/api/http";
import { formatDueIn } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { bookQueries } from "../api/queries";
import { useBorrowBook } from "../api/mutations";
import { GenreBadge } from "../components/GenreBadge";
import { Availability } from "../components/Availability";

function borrowErrorMessage(error: unknown) {
  if (error instanceof HttpError && error.code === "already_borrowed") {
    return "Quelqu'un vient d'emprunter ce livre.";
  }
  if (error instanceof HttpError && error.code === "loan_limit") {
    return "Vous avez déjà 3 emprunts : rendez un livre d'abord.";
  }
  return "L'emprunt a échoué.";
}

export function BookPage() {
  const { bookId = "" } = useParams();
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));
  const user = useAuthStore((state) => state.user);
  const borrow = useBorrowBook();
  const location = useLocation();

  return (
    <article className="grid justify-items-start gap-2">
      <Link to="/catalogue">&lt;- Retour au catalogue</Link>
      <h1>{book.title}</h1>
      <GenreBadge genre={book.genre} />
      <p>
        {book.author}, {book.year}
      </p>
      <Availability book={book} />

      {book.borrowedBy === null && user !== null && (
        <Button
          disabled={borrow.isPending}
          onClick={() => borrow.mutate({ id: book.id, userId: user.id })}
        >
          {borrow.isPending ? "Emprunt…" : "Emprunter"}
        </Button>
      )}

      {book.borrowedBy === null && user === null && (
        <Link to={`/login?redirect=${encodeURIComponent(location.pathname)}`}>
          Se connecter pour emprunter
        </Link>
      )}

      {user !== null && book.borrowedBy === user.id && book.dueDate !== null && (
        <p>Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)}.</p>
      )}

      {borrow.isError && (
        <p role="alert" className="text-red-700">
          {borrowErrorMessage(borrow.error)}
        </p>
      )}
    </article>
  );
}
