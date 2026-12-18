import { useId, type ComponentProps } from "react";

export function Field({
  label,
  error,
  ...inputProps
}: { label: string; error?: string } & ComponentProps<"input">) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1">
      <label htmlFor={id}>{label}</label>
      <input
        {...inputProps}
        id={id}
        className="rounded border px-2 py-1"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
