"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateName, type FormState } from "@/app/auth/actions";

function Save() {
  const { pending } = useFormStatus();
  return <button className="btn btn-sm" type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}
export default function NameForm({ name }: { name: string }) {
  const [state, action] = useActionState(updateName, {} as FormState);
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="acc-name">Your name</label>
        <input id="acc-name" name="name" defaultValue={name} autoComplete="name" required maxLength={120} />
      </div>
      {state.error && <p className="notice error" role="alert">{state.error}</p>}
      {state.message && <p className="notice ok" role="status">{state.message}</p>}
      <div><Save /></div>
    </form>
  );
}
