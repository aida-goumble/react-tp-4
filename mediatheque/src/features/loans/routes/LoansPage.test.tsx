import { expect, test } from "vitest";
import { screen, within } from "@testing-library/react";
import { delay, http, HttpResponse } from "msw";
import { renderApp } from "@/test/render-app";
import { lea } from "@/test/handlers";
import { server } from "@/test/server";

test("retour optimiste", async () => {
  server.use(
    http.patch("*/api/books/:id", async () => {
      await delay("infinite");
      return HttpResponse.json({});
    }),
  );
  const { user } = renderApp("/emprunts", { user: lea });

  const link = await screen.findByRole("link", { name: "Dune" });
  const row = link.closest("li");
  if (row === null) throw new Error("Ligne introuvable");
  await user.click(within(row).getByRole("button", { name: "Rendre" }));

  expect(screen.queryByRole("link", { name: "Dune" })).not.toBeInTheDocument();
});

test("échec -> le livre revient", async () => {
  server.use(
    http.patch("*/api/books/:id", () =>
      HttpResponse.json({ error: "server_error" }, { status: 500 }),
    ),
  );
  const { user } = renderApp("/emprunts", { user: lea });

  const link = await screen.findByRole("link", { name: "Dune" });
  const row = link.closest("li");
  if (row === null) throw new Error("Ligne introuvable");
  await user.click(within(row).getByRole("button", { name: "Rendre" }));

  expect(
    await screen.findByText("Le retour a échoué : le livre est revenu dans la liste."),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Dune" })).toBeInTheDocument();
});
