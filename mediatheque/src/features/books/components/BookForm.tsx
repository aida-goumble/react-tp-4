import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HttpError } from "@/shared/api/http";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/Field";
import {
  BookInputSchema,
  GENRES,
  GENRE_LABELS,
  type Book,
  type BookInput,
} from "../api/schemas";
import { useCreateBook } from "../api/mutations";

export function BookForm({ onCreated }: { onCreated: (book: Book) => void }) {
  const createBook = useCreateBook();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookInput>({
    resolver: zodResolver(BookInputSchema),
    defaultValues: { genre: "roman" },
  });

  async function onSubmit(input: BookInput) {
    try {
      const book = await createBook.mutateAsync(input);
      onCreated(book);
    } catch (error) {
      if (error instanceof HttpError && error.code === "isbn_taken") {
        setError("isbn", { message: "Cet ISBN est déjà au catalogue" });
      } else {
        setError("root", { message: "L'enregistrement a échoué, réessayez." });
      }
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="Titre" {...register("title")} error={errors.title?.message} />
      <Field
        label="Auteur"
        {...register("author")}
        error={errors.author?.message}
      />
      <Field
        label="ISBN"
        inputMode="numeric"
        {...register("isbn")}
        error={errors.isbn?.message}
      />
      <Field
        label="Année"
        type="number"
        {...register("year", { valueAsNumber: true })}
        error={errors.year?.message}
      />

      <label className="grid gap-1">
        Genre
        <select className="rounded border px-2 py-1" {...register("genre")}>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>
      {errors.genre && (
        <p className="text-sm text-red-700">{errors.genre.message}</p>
      )}

      {errors.root && (
        <p role="alert" className="text-red-700">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        Ajouter
      </Button>
    </form>
  );
}
