"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** A form button that prevents double clicks. Set `confirm` to ask before continuing. */
export function SubmitButton(props: {
  children: ReactNode;
  className?: string;
  confirm?: string;
  label?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={props.className}
      aria-label={props.label}
      disabled={pending}
      onClick={(event) => {
        if (props.confirm && !window.confirm(props.confirm)) event.preventDefault();
      }}
    >
      {props.children}
    </button>
  );
}
