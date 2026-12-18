import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "@/test/render-app";

test("page privée -> connexion -> retour", async () => {
  const { user, router } = renderApp("/emprunts");

  await screen.findByRole("heading", { name: "Connexion" });
  expect(router.state.location.search).toBe("?redirect=%2Femprunts");

  await user.type(screen.getByLabelText("E-mail"), "lea@mediatheque.fr");
  await user.type(screen.getByLabelText("Mot de passe"), "lea");
  await user.click(screen.getByRole("button", { name: "Se connecter" }));

  expect(
    await screen.findByRole("heading", { name: "Mes emprunts" }),
  ).toBeInTheDocument();
  expect(router.state.location.pathname).toBe("/emprunts");
});

test("mauvais mot de passe : erreur et e-mail conservé", async () => {
  const { user } = renderApp("/login");

  await user.type(await screen.findByLabelText("E-mail"), "lea@mediatheque.fr");
  await user.type(screen.getByLabelText("Mot de passe"), "faux");
  await user.click(screen.getByRole("button", { name: "Se connecter" }));

  expect(
    await screen.findByText("E-mail ou mot de passe incorrect."),
  ).toBeInTheDocument();
  expect(screen.getByLabelText("E-mail")).toHaveValue("lea@mediatheque.fr");
});
