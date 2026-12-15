
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ResellersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/dashboard");

  const { data: resellers, error } = await supabase.rpc(
    "admin_list_resellers"
  );

  if (error) {
    return <main style={{ padding: 30 }}>Gabim: {error.message}</main>;
  }

  return (
    <main style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>FRESH TV – Reseller Management</h1>

      <p>Lista e reseller-ave të regjistruar</p>

      <a href="/dashboard">← Kthehu në Dashboard</a>

      <div style={{ overflowX: "auto", marginTop: 25 }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr>
              <th style={{ padding: 12 }}>Emri</th>
              <th style={{ padding: 12 }}>Email</th>
              <th style={{ padding: 12 }}>Regjistruar</th>
              <th style={{ padding: 12 }}>Kredite</th>
              <th style={{ padding: 12 }}>Klientë</th>
              <th style={{ padding: 12 }}>Detajet</th>
            </tr>
          </thead>

          <tbody>
            {resellers?.map((reseller: any) => (
              <tr key={reseller.reseller_id}>
                <td style={{ padding: 12 }}>
                  {reseller.full_name || "Pa emër"}
                </td>

                <td style={{ padding: 12 }}>{reseller.email}</td>

                <td style={{ padding: 12 }}>
                  {new Date(reseller.registered_at).toLocaleDateString("sq-AL")}
                </td>

                <td style={{ padding: 12 }}>{reseller.balance}</td>

                <td style={{ padding: 12 }}>{reseller.clients_count}</td>

                <td style={{ padding: 12 }}>
                  <a
                    href={`/dashboard/resellers/details?id=${reseller.reseller_id}`}
                    style={{
                      color: "#168653",
                      fontWeight: "bold",
                      textDecoration: "none",
                    }}
                  >
                    Shiko detajet →
                  </a>
                </td>
              </tr>
            ))}

            {(!resellers || resellers.length === 0) && (
              <tr>
                <td colSpan={6} style={{ padding: 15 }}>
                  Ende nuk ka reseller-a të regjistruar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
