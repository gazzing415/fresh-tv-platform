
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { copy, Lang } from "@/lib/i18n";
import {
  LayoutDashboard,
  Users,
  MonitorPlay,
  Wallet,
  LogOut,
  Globe,
  ShieldCheck,
  PlusCircle,
  Clock3,
  CreditCard,
} from "lucide-react";

type Props = {
  user: { email: string; name: string; role: string };
  balance: number;
  clients: number;
  activations: number;
  ledger: {
    id: string;
    amount: number;
    description: string | null;
    created_at: string;
  }[];
};

export default function DashboardClient({
  user,
  balance,
  clients,
  activations,
  ledger,
}: Props) {
  const [lang, setLang] = useState<Lang>("sq");
  const t = copy[lang];

  const [showAdmin, setShowAdmin] = useState(false);
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState("10");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function logout() {
    await createClient().auth.signOut();
    location.href = "/login";
  }

  async function addCredits(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/credits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: target,
          amount: Number(amount),
          description: note || "Admin credit adjustment",
        }),
      });

      const j = await res.json();

      setMessage(
        res.ok
          ? "Kreditë u shtuan me sukses."
          : j.error || "Gabim"
      );
    } catch {
      setMessage("Gabim gjatë komunikimit me serverin.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">
          FRESH <span>TV</span>
        </div>

        <nav className="nav">
          <a className="active" href="/dashboard">
            <LayoutDashboard size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
            {t.overview}
          </a>

          <a href="/clients">
            <Users size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
            {t.clients}
          </a>

          <a href="/services">
            <MonitorPlay size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
            {t.activations}
          </a>

          <a href="/dashboard/credits">
            <CreditCard size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
            {user.role === "admin" ? "Credit Requests" : "Kërko kredi"}
          </a>

          <a href="#credits">
            <Wallet size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
            {t.credits}
          </a>

          {user.role === "admin" && (
            <>
              <button onClick={() => setShowAdmin(!showAdmin)}>
                <ShieldCheck size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
                {t.adminPanel}
              </button>

              <a href="/dashboard/resellers">
                <Users size={17} style={{ verticalAlign: "middle", marginRight: 10 }} />
                Reseller Management
              </a>
            </>
          )}
        </nav>

        <small>FRESH TV • v1.0</small>
      </aside>

      <section className="main">
        <header className="top">
          <div>
            <b>{t.dashboard}</b>
            <div className="muted" style={{ fontSize: 12 }}>
              {user.email}
            </div>
          </div>

          <div className="row">
            <button
              className="lang"
              onClick={() => setLang(lang === "sq" ? "en" : "sq")}
            >
              <Globe size={14} style={{ verticalAlign: "middle", marginRight: 5 }} />
              {lang.toUpperCase()}
            </button>

            <button className="lang" onClick={logout}>
              <LogOut size={15} />
            </button>
          </div>
        </header>

        <main className="content">
          <p className="eyebrow">
            FRESH TV / {user.role === "admin" ? "ADMIN" : "RESELLER"}
          </p>

          <h1 className="h1">
            {t.welcome}{user.name ? ", " + user.name : ""}
          </h1>

          <p className="muted">{t.subtitle}</p>

          <div className="notice" style={{ marginTop: 20 }}>
            {t.demo}
          </div>

          <div className="grid">
            <div className="card">
              <div className="label">{t.balance}</div>
              <div className="metric">
                {balance}{" "}
                <span style={{ fontSize: 13, color: "#718078" }}>
                  credits
                </span>
              </div>
            </div>

            <div className="card" id="clients">
              <div className="label">{t.totalClients}</div>
              <div className="metric">{clients}</div>
            </div>

            <div className="card" id="activations">
              <div className="label">{t.totalActivations}</div>
              <div className="metric">{activations}</div>
            </div>

            <div className="card">
              <div className="label">{t.role}</div>
              <div
                className="metric"
                style={{ fontSize: 19, textTransform: "capitalize" }}
              >
                {user.role}
              </div>
            </div>
          </div>

          {showAdmin && user.role === "admin" && (
            <div className="card" style={{ marginBottom: 20 }}>
              <h2 className="section-title">{t.addCredits}</h2>

              <form onSubmit={addCredits}>
                <div className="field">
                  <label>{t.resellerEmail}</label>
                  <input
                    type="email"
                    required
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label>{t.amount}</label>
                  <input
                    type="number"
                    min="1"
                    max="100000"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label>Shënim / Note</label>
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                <button className="btn" disabled={busy}>
                  <PlusCircle
                    size={15}
                    style={{ verticalAlign: "middle", marginRight: 7 }}
                  />
                  {busy ? "Duke ruajtur..." : t.submit}
                </button>

                {message && (
                  <p className={message.includes("sukses") ? "success" : "error"}>
                    {message}
                  </p>
                )}
              </form>
            </div>
          )}

          <div className="card" id="credits">
            <div className="row">
              <h2 className="section-title">{t.ledger}</h2>
              <Clock3 color="#718078" size={18} />
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{t.date}</th>
                    <th>{t.service}</th>
                    <th>{t.status}</th>
                    <th>Credits</th>
                  </tr>
                </thead>

                <tbody>
                  {ledger.length ? (
                    ledger.map((x) => (
                      <tr key={x.id}>
                        <td>
                          {new Date(x.created_at).toLocaleString(
                            lang === "sq" ? "sq-AL" : "en-US"
                          )}
                        </td>
                        <td>{x.description || "Credit transaction"}</td>
                        <td>
                          <span className="pill">Recorded</span>
                        </td>
                        <td
                          style={{
                            fontWeight: 700,
                            color: x.amount >= 0 ? "#168653" : "#b42318",
                          }}
                        >
                          {x.amount > 0 ? "+" : ""}
                          {x.amount}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4}>{t.noRows}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="muted" style={{ fontSize: 12, marginTop: 20 }}>
            © {new Date().getFullYear()} FRESH TV. All rights reserved.
          </p>
        </main>
      </section>
    </div>
  );
}
