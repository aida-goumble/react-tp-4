import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "@/features/books";

export function LoanCount({ userId }: { userId: string }) {
  const { data } = useQuery(bookQueries.borrowedBy(userId));

  if (data === undefined) {
    return null;
  }
  return <span>({data.length})</span>;
}
