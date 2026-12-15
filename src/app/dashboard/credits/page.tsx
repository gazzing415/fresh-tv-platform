
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CreditsUI from "./ui";

export default async function CreditsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    return (
      <main style={{ padding: 30 }}>
        Gabim gjatë leximit të profilit.
      </main>
    );
  }

  const { data: requests, error } = await supabase
    .from("credit_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main style={{ padding: 30 }}>
        Gabim gjatë ngarkimit të kërkesave: {error.message}
      </main>
    );
  }

  return (
    <CreditsUI
      role={profile.role}
      requests={requests || []}
    />
  );
}
