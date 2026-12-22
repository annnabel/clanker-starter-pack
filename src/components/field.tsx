import type { ReactNode } from "react";

type InputProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

/** A labelled form field that connects its error message for screen readers. */
export function Field(props: {
  label: string;
  name: string;
  error?: string;
  children: (input: InputProps) => ReactNode;
}) {
  const { label, name, error, children } = props;
  const errorId = `${name}-error`;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children({
        id: name,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
