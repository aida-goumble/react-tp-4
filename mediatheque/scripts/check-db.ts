import { readFileSync } from "node:fs";
import { z } from "zod";
import { BookSchema } from "../src/features/books/api/schemas.ts";

const chemin = process.argv[2] ?? "db.json";
const db = JSON.parse(readFileSync(chemin, "utf-8"));

let valides = 0;
let refuses = 0;

for (const book of db.books) {
  const result = BookSchema.safeParse(book);
  if (result.success) {
    valides++;
  } else {
    refuses++;
    console.log(`Livre refusé (id ${book.id}) :`);
    console.log(z.prettifyError(result.error));
  }
}

console.log(`${valides} livres valides, ${refuses} refusés`);