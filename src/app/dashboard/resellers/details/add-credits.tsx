
"use client";

import { useState } from "react";

export default function AddCredits({
  email,
}: {
  email: string;
}) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch("/api/admin/credits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount: Number(amount),
          description: description || "Kredi të shtuara nga Admin",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gabim gjatë shtimit të kredive");
      }

      setSuccess(true);
      setMessage("Kreditë u shtuan me sukses!");
      setAmount("");
      setDescription("");

    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Ndodhi një gabim"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      style={{
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 12,
        marginTop: 25,
      }}
    >
      <h2>Shto kredi për reseller-in</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginTop: 15 }}>
          <label>Sasia e kredive</label>
          <input
            type="number"
            min="1"
            max="100000"
            step="1"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: 12,
              marginTop: 6,
            }}
          />
        </div>

        <div style={{ marginTop: 15 }}>
          <label>Përshkrimi</label>
          <input
            type="text"
            maxLength={120}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="P.sh. Shtim kredish"
            style={{
              display: "block",
              width: "100%",
              padding: 12,
              marginTop: 6,
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: 20,
            padding: "12px 22px",
            background: "#15803d",
            color: "white",
            border: 0,
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          {loading ? "Duke shtuar..." : "Shto kredi"}
        </button>

        {message && (
          <p style={{ color: success ? "green" : "red", marginTop: 15 }}>
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
