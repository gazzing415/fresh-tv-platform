
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AddCredits from "./add-credits";

type Props = {
  searchParams: Promise<{ id?: string }>;
};

export default async function ResellerDetailsPage({
  searchParams,
}: Props) {
  const { id } = await searchParams;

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

  if (!id) {
    return (
      <main style={{ padding: 30 }}>
        <h1>Reseller ID mungon</h1>
        <a href="/dashboard/resellers">Kthehu te lista</a>
      </main>
    );
  }

  const { data: resellers, error: resellerError } =
    await supabase.rpc("admin_list_resellers");

  if (resellerError) {
    return (
      <main style={{ padding: 30 }}>
        <h1>Gabim</h1>
        <p>{resellerError.message}</p>
      </main>
    );
  }

  const selectedReseller = resellers?.find(
    (item: any) => item.reseller_id === id
  );

  if (!selectedReseller) {
    return (
      <main style={{ padding: 30 }}>
        <h1>Reseller nuk u gjet</h1>
        <a href="/dashboard/resellers">Kthehu te lista</a>
      </main>
    );
  }

  const { data: details, error } = await supabase.rpc(
    "admin_reseller_details",
    { target_reseller_id: id }
  );

  if (error) {
    return (
      <main style={{ padding: 30 }}>
        <h1>Gabim në ngarkimin e detajeve</h1>
        <p>{error.message}</p>
      </main>
    );
  }

  return (
    <main style={{ padding: 30, fontFamily: "Arial" }}>
      <a href="/dashboard/resellers">
        ← Kthehu te Reseller Management
      </a>

      <h1 style={{ marginTop: 25 }}>
        Detajet e Reseller-it
      </h1>

      <section
        style={{
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 12,
          marginTop: 20,
        }}
      >
        <h2>{selectedReseller.full_name || "Pa emër"}</h2>
        <p>Email: {selectedReseller.email}</p>
        <p>
          Kredi: <strong>{selectedReseller.balance}</strong>
        </p>
        <p>Klientë: {selectedReseller.clients_count}</p>
        <p>
          Regjistruar:{" "}
          {new Date(
            selectedReseller.registered_at
          ).toLocaleDateString("sq-AL")}
        </p>
      </section>

      <AddCredits email={selectedReseller.email} />

      <h2 style={{ marginTop: 35 }}>
        Klientët e reseller-it
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: 12 }}>Emri</th>
              <th style={{ textAlign: "left", padding: 12 }}>Email</th>
              <th style={{ textAlign: "left", padding: 12 }}>Regjistruar</th>
            </tr>
          </thead>
          <tbody>
            {details?.clients?.length ? (
              details.clients.map((client: any) => (
                <tr key={client.id}>
                  <td style={{ padding: 12 }}>{client.name}</td>
                  <td style={{ padding: 12 }}>
                    {client.email || "-"}
                  </td>
                  <td style={{ padding: 12 }}>
                    {new Date(
                      client.created_at
                    ).toLocaleDateString("sq-AL")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ padding: 12 }}>
                  Ky reseller ende nuk ka klientë.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 style={{ marginTop: 35 }}>
        Historiku i kredive
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: 12 }}>Data</th>
              <th style={{ textAlign: "left", padding: 12 }}>
                Përshkrimi
              </th>
              <th style={{ textAlign: "left", padding: 12 }}>
                Kreditë
              </th>
            </tr>
          </thead>
          <tbody>
            {details?.transactions?.length ? (
              details.transactions.map((transaction: any) => (
                <tr key={transaction.id}>
                  <td style={{ padding: 12 }}>
                    {new Date(
                      transaction.created_at
                    ).toLocaleString("sq-AL")}
                  </td>
                  <td style={{ padding: 12 }}>
                    {transaction.description || "-"}
                  </td>
                  <td style={{ padding: 12 }}>
                    {transaction.amount > 0 ? "+" : ""}
                    {transaction.amount}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ padding: 12 }}>
                  Nuk ka transaksione.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
