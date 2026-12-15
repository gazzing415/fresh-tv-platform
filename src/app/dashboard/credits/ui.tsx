
"use client";

import { useState } from "react";

type CreditRequest = {
  id: string;
  amount: number;
  note: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
  reseller_id: string;
};

type Props = {
  role: string;
  requests: CreditRequest[];
};

export default function CreditsUI({ role, requests: initialRequests }: Props) {
  const [requests, setRequests] = useState(initialRequests);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const isAdmin = role === "admin";

  async function submitRequest() {
    setMessage("");

    const value = Number(amount);

    if (!Number.isInteger(value) || value < 1 || value > 100000) {
      setMessage("Vendos një shumë të vlefshme kredish.");
      return;
    }

    setBusy(true);

    try {
      const response = await fetch("/api/credit-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          amount: value,
          note,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gabim gjatë kërkesës.");
      }

      setRequests((previous) => [result.request, ...previous]);
      setAmount("");
      setNote("");
      setMessage("Kërkesa u dërgua me sukses!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Ndodhi një gabim."
      );
    } finally {
      setBusy(false);
    }
  }

  async function reviewRequest(id: string, decision: "approved" | "rejected") {
    const confirmation =
      decision === "approved"
        ? "A dëshiron ta aprovosh këtë kërkesë dhe t'i shtosh kreditë?"
        : "A dëshiron ta refuzosh këtë kërkesë?";

    if (!window.confirm(confirmation)) return;

    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/credit-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "review",
          requestId: id,
          decision,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gabim gjatë shqyrtimit.");
      }

      setRequests((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, status: decision } : item
        )
      );

      setMessage(
        decision === "approved"
          ? "Kërkesa u aprovua dhe kreditë u shtuan!"
          : "Kërkesa u refuzua."
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Ndodhi një gabim."
      );
    } finally {
      setBusy(false);
    }
  }

  const statusLabel = (status: string) => {
    if (status === "approved") return "Aprovuar";
    if (status === "rejected") return "Refuzuar";
    return "Në pritje";
  };

  return (
    <main style={{ padding: 30, fontFamily: "Arial", maxWidth: 1100 }}>
      <a href="/dashboard">← Kthehu në Dashboard</a>

      <h1 style={{ marginTop: 25 }}>Menaxhimi i kredive</h1>

      <p>
        {isAdmin
          ? "Shiko dhe shqyrto kërkesat për kredi nga reseller-at."
          : "Kërko kredi nga administratori dhe përcill gjendjen e kërkesave."}
      </p>

      {!isAdmin && (
        <section
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 20,
            marginTop: 25,
          }}
        >
          <h2>Kërko kredi</h2>

          <label htmlFor="credit-amount">Sasia e kredive</label>
          <input
            id="credit-amount"
            type="number"
            min="1"
            max="100000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="P.sh. 100"
            style={{
              display: "block",
              width: "100%",
              maxWidth: 400,
              padding: 12,
              marginTop: 8,
              marginBottom: 15,
            }}
          />

          <label htmlFor="credit-note">Shënim (opsional)</label>
          <textarea
            id="credit-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Shkruaj një mesazh për administratorin..."
            maxLength={300}
            style={{
              display: "block",
              width: "100%",
              maxWidth: 400,
              minHeight: 80,
              padding: 12,
              marginTop: 8,
              marginBottom: 15,
            }}
          />

          <button
            onClick={submitRequest}
            disabled={busy}
            style={{
              padding: "12px 22px",
              background: "#168653",
              color: "white",
              border: 0,
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {busy ? "Duke dërguar..." : "Dërgo kërkesën"}
          </button>
        </section>
      )}

      {message && (
        <p style={{ marginTop: 20, fontWeight: "bold" }}>{message}</p>
      )}

      <h2 style={{ marginTop: 35 }}>
        {isAdmin ? "Kërkesat e reseller-ave" : "Historiku i kërkesave të mia"}
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 15,
            textAlign: "left",
          }}
        >
          <thead>
            <tr>
              {isAdmin && <th style={{ padding: 12 }}>Reseller ID</th>}
              <th style={{ padding: 12 }}>Data</th>
              <th style={{ padding: 12 }}>Kreditë</th>
              <th style={{ padding: 12 }}>Shënimi</th>
              <th style={{ padding: 12 }}>Statusi</th>
              {isAdmin && <th style={{ padding: 12 }}>Veprimi</th>}
            </tr>
          </thead>

          <tbody>
            {requests.map((item) => (
              <tr key={item.id}>
                {isAdmin && (
                  <td style={{ padding: 12, fontSize: 12 }}>
                    {item.reseller_id}
                  </td>
                )}

                <td style={{ padding: 12 }}>
                  {new Date(item.created_at).toLocaleString("sq-AL")}
                </td>

                <td style={{ padding: 12 }}>{item.amount}</td>

                <td style={{ padding: 12 }}>{item.note || "-"}</td>

                <td style={{ padding: 12 }}>
                  {statusLabel(item.status)}
                </td>

                {isAdmin && (
                  <td style={{ padding: 12 }}>
                    {item.status === "pending" ? (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          disabled={busy}
                          onClick={() => reviewRequest(item.id, "approved")}
                        >
                          Aprovo
                        </button>

                        <button
                          disabled={busy}
                          onClick={() => reviewRequest(item.id, "rejected")}
                        >
                          Refuzo
                        </button>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                )}
              </tr>
            ))}

            {requests.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 6 : 4} style={{ padding: 15 }}>
                  Ende nuk ka kërkesa për kredi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
