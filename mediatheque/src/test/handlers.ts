import { http, HttpResponse } from "msw";
import type { Book } from "@/features/books";
import type { User } from "@/features/auth";

const INITIAL_BOOKS: Book[] = [
  {
    id: "11",
    isbn: "9782625276015",
    title: "Dune",
    author: "Frank Herbert",
    genre: "sf",
    year: 1965,
    borrowedBy: "u2",
    dueDate: "2026-12-09",
  },
  {
    id: "12",
    isbn: "9782895559795",
    title: "Fondation",
    author: "Isaac Asimov",
    genre: "sf",
    year: 1951,
    borrowedBy: null,
    dueDate: null,
  },
  {
    id: "17",
    isbn: "9782842684655",
    title: "Le Seigneur des anneaux",
    author: "J. R. R. Tolkien",
    genre: "fantasy",
    year: 1954,
    borrowedBy: "u2",
    dueDate: "2026-11-20",
  },
  {
    id: "25",
    isbn: "9782962459577",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    genre: "jeunesse",
    year: 1943,
    borrowedBy: null,
    dueDate: null,
  },
];

let books: Book[] = structuredClone(INITIAL_BOOKS);

export function resetBooks() {
  books = structuredClone(INITIAL_BOOKS);
}

export const lea: User = {
  id: "u2",
  email: "lea@mediatheque.fr",
  name: "Léa Martin",
  role: "member",
};

export const admin: User = {
  id: "u1",
  email: "admin@mediatheque.fr",
  name: "Camille Admin",
  role: "admin",
};

export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const params = new URL(request.url).searchParams;
    const q = params.get("title:contains");
    const genre = params.get("genre");
    const borrowedBy = params.get("borrowedBy");

    const result = books.filter(
      (book) =>
        (q === null || book.title.toLowerCase().includes(q.toLowerCase())) &&
        (genre === null || book.genre === genre) &&
        (borrowedBy === null || book.borrowedBy === borrowedBy),
    );

    const page = params.get("_page");
    if (page === null) {
      return HttpResponse.json(result);
    }
    const perPage = Number(params.get("_per_page"));
    const start = (Number(page) - 1) * perPage;
    return HttpResponse.json({
      data: result.slice(start, start + perPage),
      items: result.length,
      pages: Math.max(1, Math.ceil(result.length / perPage)),
    });
  }),

  http.get("*/api/books/:id", ({ params }) => {
    const book = books.find((b) => b.id === params.id);
    if (book === undefined) {
      return HttpResponse.json({ error: "Not Found" }, { status: 404 });
    }
    return HttpResponse.json(book);
  }),

  http.post("*/api/books", async ({ request }) => {
    const input = (await request.json()) as Book;
    if (books.some((b) => b.isbn === input.isbn)) {
      return HttpResponse.json({ error: "isbn_taken" }, { status: 409 });
    }
    const book: Book = { ...input, id: "99", borrowedBy: null, dueDate: null };
    books.push(book);
    return HttpResponse.json(book, { status: 201 });
  }),

  http.patch("*/api/books/:id", async ({ params, request }) => {
    const changes = (await request.json()) as Partial<Book>;
    const book = books.find((b) => b.id === params.id);
    if (book === undefined) {
      return HttpResponse.json({ error: "not_found" }, { status: 404 });
    }
    Object.assign(book, changes);
    return HttpResponse.json(book);
  }),

  http.post("*/api/login", async ({ request }) => {
    const { email, password } = (await request.json()) as {
      email: string;
      password: string;
    };
    if (email === lea.email && password === "lea") {
      return HttpResponse.json(lea);
    }
    if (email === admin.email && password === "admin") {
      return HttpResponse.json(admin);
    }
    return HttpResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }),
];
