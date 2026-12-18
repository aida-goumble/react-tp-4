import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/Field";
import { Panel } from "@/shared/ui/Panel";
import { login } from "../api";
import { useAuthStore } from "../store";

type LoginState = { error: string | null; email: string };

function safeRedirect(value: string | null) {
  if (value !== null && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/catalogue";
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </Button>
  );
}

export function LoginPage() {
  const [params] = useSearchParams();
  const redirect = safeRedirect(params.get("redirect"));
  const navigate = useNavigate();
  const saveUser = useAuthStore((state) => state.login);

  const [state, formAction] = useActionState(
    async (_previous: LoginState, formData: FormData): Promise<LoginState> => {
      const email = String(formData.get("email"));
      const password = String(formData.get("password"));
      try {
        const user = await login(email, password);
        saveUser(user);
        navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        if (error instanceof HttpError && error.status === 401) {
          return { error: "E-mail ou mot de passe incorrect.", email };
        }
        return { error: "La connexion a échoué, réessayez.", email };
      }
    },
    { error: null, email: "" },
  );

  return (
    <Panel title="Connexion">
      <form action={formAction} className="grid max-w-sm gap-4">
        <Field
          label="E-mail"
          name="email"
          type="email"
          defaultValue={state.email}
        />
        <Field label="Mot de passe" name="password" type="password" />
        {state.error && (
          <p role="alert" className="text-red-700">
            {state.error}
          </p>
        )}
        <SubmitButton />
      </form>
    </Panel>
  );
}
