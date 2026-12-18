import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";
import { Panel } from "@/shared/ui/Panel";

export function RouteError() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <Panel title="Page introuvable">
        <p>{String(error.data)}</p>
        <Link to="/catalogue">Retour au catalogue</Link>
      </Panel>
    );
  }

  return (
    <ErrorView
      message={error instanceof Error ? error.message : "Erreur inattendue"}
    />
  );
}
