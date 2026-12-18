import { Link } from "react-router";
import { cn } from "cn";
import { GenreBadge, type Book } from "@/features/books";
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

export function LoanRow({
  book,
  onReturn,
}: {
  book: Book;
  onReturn: () => void;
}) {
  if (book.dueDate === null) {
    return null;
  }
  const late = daysUntil(book.dueDate) < 0;

  return (
    <li className="flex flex-wrap items-center gap-4 rounded-xl border p-4">
      <Link to={`/catalogue/${book.id}`}>{book.title}</Link>
      <GenreBadge genre={book.genre} />
      <span className={cn(late && "text-red-700")}>
        {late ? "En retard : " : "À rendre "}
        {formatDueIn(book.dueDate)} ({formatDate(book.dueDate)})
      </span>
      <Button onClick={onReturn}>Rendre</Button>
    </li>
  );
}
