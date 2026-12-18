import { expect, test } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { renderApp } from "@/test/render-app";
import { admin, lea } from "@/test/handlers";

test("un lecteur est redirigé", async () => {
  const { router } = renderApp("/admin", { user: lea });
  await waitFor(() => expect(router.state.location.pathname).toBe("/catalogue"));
});

test("champs invalides", async () => {
  const { user } = renderApp("/admin", { user: admin });

  await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
  await user.click(screen.getByRole("button", { name: "Ajouter" }));

  expect(await screen.findByText("Titre obligatoire")).toBeInTheDocument();
  expect(screen.getByText("Auteur obligatoire")).toBeInTheDocument();
  expect(screen.getByText("L'ISBN compte 13 chiffres")).toBeInTheDocument();
  expect(screen.getByText("Année obligatoire")).toBeInTheDocument();
});

test("ISBN déjà présent", async () => {
  const { user } = renderApp("/admin", { user: admin });

  await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
  await user.type(screen.getByLabelText("Titre"), "Dune");
  await user.type(screen.getByLabelText("Auteur"), "Frank Herbert");
  await user.type(screen.getByLabelText("ISBN"), "9782625276015");
  await user.type(screen.getByLabelText("Année"), "1965");
  await user.click(screen.getByRole("button", { name: "Ajouter" }));

  expect(
    await screen.findByText("Cet ISBN est déjà au catalogue"),
  ).toBeInTheDocument();
});

test("création réussie", async () => {
  const { user, router } = renderApp("/admin", { user: admin });

  await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
  await user.type(screen.getByLabelText("Titre"), "Les Fourmis");
  await user.type(screen.getByLabelText("Auteur"), "Bernard Werber");
  await user.type(screen.getByLabelText("ISBN"), "9782253063339");
  await user.type(screen.getByLabelText("Année"), "1991");
  await user.click(screen.getByRole("button", { name: "Ajouter" }));

  expect(
    await screen.findByRole("heading", { level: 1, name: "Les Fourmis" }),
  ).toBeInTheDocument();
  expect(router.state.location.pathname).toBe("/catalogue/99");
});
