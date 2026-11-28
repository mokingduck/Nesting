import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { signOut } from "@/app/auth/actions";
import NameForm from "@/components/NameForm";
import { ResetForm } from "@/components/PasswordForms";

export const metadata: Metadata = { title: "Your account" };
export const dynamic = "force-dynamic";

const LABEL: Record<string, string> = { new: "Received", contacted: "We replied", in_progress: "In progress", done: "Done", archived: "Closed" };
type Row = { id: string; created_at: string; topic: string | null; message: string | null; status: string };

export default async function AccountPage() {
  if (!isSupabaseConfigured) redirect("/login");
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) redirect("/login?next=/account");

  const { data: isAdmin } = await supabase.rpc("is_admin");
  const { data: rows } = await supabase
    .from("project_requests")
    .select("id, created_at, topic, message, status")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);
  const requests = (rows ?? []) as Row[];
  const name = (user.user_metadata?.full_name as string | undefined) ?? user.email?.split("@")[0] ?? "";
  const since = new Date(user.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <main id="main" className="auth-page">
      <div className="dash" style={{ width: "100%", maxWidth: 760 }}>
        <div className="glass panel dash-head">
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <span className="avatar" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
            <div>
              <h1 style={{ fontSize: 30 }}>Hi, <em>{name}.</em></h1>
              <p className="small">{user.email} · member since {since}</p>
            </div>
          </div>
          <form action={signOut}><button className="btn btn-glass btn-sm" type="submit">Sign out</button></form>
        </div>

        {isAdmin && (
          <div className="glass panel" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <div><h2 style={{ margin: 0 }}>Founder tools</h2><p className="muted">You can see every project request.</p></div>
            <Link className="btn btn-sm" href="/admin">Open requests</Link>
          </div>
        )}

        <section className="glass panel" aria-labelledby="req-h">
          <h2 id="req-h">Your requests</h2>
          {requests.length === 0 ? (
            <div className="empty">
              <h3>No requests yet</h3>
              <p>When you send a project request while signed in, it shows up here with its status.</p>
              <Link className="btn" href="/start">Start a project</Link>
            </div>
          ) : (
            <ul className="req-list">
              {requests.map((r) => (
                <li key={r.id} className="req glass-flat" style={{ borderRadius: 20, background: "var(--inset)" }}>
                  <div className="req-top">
                    <h3>{r.topic ?? "Project request"}</h3>
                    <span className="status" data-s={r.status}>{LABEL[r.status] ?? r.status}</span>
                  </div>
                  <time dateTime={r.created_at}>{new Date(r.created_at).toLocaleDateString("en-US", { dateStyle: "medium" })}</time>
                  <p className="req-msg">{(r.message ?? "").slice(0, 220)}{(r.message ?? "").length > 220 ? "…" : ""}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass panel" aria-labelledby="prof-h">
          <h2 id="prof-h">Profile</h2>
          <NameForm name={name} />
        </section>

        <section className="glass panel" aria-labelledby="pw-h">
          <h2 id="pw-h">Change password</h2>
          <ResetForm />
        </section>
      </div>
    </main>
  );
}
