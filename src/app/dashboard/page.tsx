
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardClient from "./ui";

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const {
    data: profile,
    error: profileError,
  } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const {
    data: wallet,
    error: walletError,
  } = await supabase
    .from("credit_wallets")
    .select("balance")
    .eq("user_id", user.id)
    .maybeSingle();

  console.log("FRESH TV WALLET CHECK:", {
    userId: user.id,
    wallet,
    walletError,
    profile,
    profileError,
  });

  const { data: ledger } = await supabase
    .from("credit_transactions")
    .select("id, amount, description, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(8);

  const { count: clientCount } = await supabase
    .from("clients")
    .select("*", { count: "exact", head: true })
    .eq("reseller_id", user.id);

  const { count: activationCount } = await supabase
    .from("activations")
    .select("*", { count: "exact", head: true })
    .eq("reseller_id", user.id);

  return (
    <DashboardClient
      user={{
        email: user.email || "",
        name: profile?.full_name || "",
        role: profile?.role || "reseller",
      }}
      balance={wallet?.balance ?? 0}
      clients={clientCount || 0}
      activations={activationCount || 0}
      ledger={ledger || []}
    />
  );
}
