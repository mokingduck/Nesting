import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  let user: { name: string; email: string } | null = null;
  if (isSupabaseConfigured) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        const email = data.user.email ?? "";
        user = { email, name: (data.user.user_metadata?.full_name as string | undefined) ?? email.split("@")[0] };
      }
    } catch { /* show the signed-out header */ }
  }
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <HeaderClient user={user} />
    </>
  );
}
