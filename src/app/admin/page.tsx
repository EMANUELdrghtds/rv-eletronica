
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Star,
  LogIn,
  LogOut,
  Check,
  X,
  Trash2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadReviews() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/avaliacoes");
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "NÃ£o foi possÃ­vel carregar as avaliaÃ§Ãµes.");
        setLoggedIn(false);
        return;
      }

      setReviews(data);
      setLoggedIn(true);
    } catch {
      setError("Erro de conexÃ£o.");
    } finally {
      setLoading(false);
    }
  }

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "NÃ£o foi possÃ­vel entrar.");
        return;
      }

      setPassword("");
      await loadReviews();
    } catch {
      setError("Erro de conexÃ£o.");
    } finally {
      setLoading(false);
    }
  }

  async function updateReview(
    id: number,
    status: "approved" | "rejected"
  ) {
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/admin/avaliacoes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "NÃ£o foi possÃ­vel atualizar.");
        return;
      }

      setMessage(data.message);
      await loadReviews();
    } catch {
      setError("Erro de conexÃ£o.");
    }
  }

  async function deleteReview(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir esta avaliaÃ§Ã£o?")) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/admin/avaliacoes", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "NÃ£o foi possÃ­vel excluir.");
        return;
      }

      setMessage(data.message);
      await loadReviews();
    } catch {
      setError("Erro de conexÃ£o.");
    }
  }

  async function logout() {
    setLoggedIn(false);
    setReviews([]);
    setMessage("");
    setError("");
  }

  useEffect(() => {
    // A sessÃ£o serÃ¡ verificada pelo servidor.
    loadReviews();
  }, []);

  const pending = reviews.filter((review) => review.status === "pending");
  const approved = reviews.filter((review) => review.status === "approved");
  const rejected = reviews.filter((review) => review.status === "rejected");

  if (!loggedIn) {
    return (
      <main style={styles.page}>
        <form onSubmit={login} style={styles.loginCard}>
          <div style={styles.icon}>
            <ShieldCheck size={32} />
          </div>

          <h1 style={styles.heading}>Painel administrativo</h1>
          <p style={styles.muted}>RV EletrÃ´nica Â· Acesso restrito</p>

          <label style={styles.label} htmlFor="password">
            Senha administrativa
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Digite sua senha"
            required
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button disabled={loading} type="submit" style={styles.primary}>
            <LogIn size={18} />
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <Link href="/" style={styles.backLink}>Voltar ao site</Link>
        </form>
      </main>
    );
  }

  return (
    <main style={styles.dashboard}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.heading}>RV EletrÃ´nica</h1>
          <p style={styles.muted}>Gerenciamento de avaliaÃ§Ãµes</p>
        </div>

        <div style={styles.headerActions}>
          <button onClick={loadReviews} style={styles.secondary}>
            <RefreshCw size={16} /> Atualizar
          </button>
          <button onClick={logout} style={styles.secondary}>
            <LogOut size={16} /> Sair
          </button>
        </div>
      </header>

      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}

      <section style={styles.stats}>
        <div style={styles.statCard}>
          <strong>{reviews.length}</strong>
          <span>Total</span>
        </div>
        <div style={styles.statCard}>
          <strong>{pending.length}</strong>
          <span>Pendentes</span>
        </div>
        <div style={styles.statCard}>
          <strong>{approved.length}</strong>
          <span>Aprovadas</span>
        </div>
        <div style={styles.statCard}>
          <strong>{rejected.length}</strong>
          <span>Rejeitadas</span>
        </div>
      </section>

      <h2 style={styles.sectionHeading}>AvaliaÃ§Ãµes recebidas</h2>

      {reviews.length === 0 ? (
        <p style={styles.empty}>Nenhuma avaliaÃ§Ã£o recebida ainda.</p>
      ) : (
        <section style={styles.reviewList}>
          {reviews.map((review) => (
            <article key={review.id} style={styles.reviewCard}>
              <div style={styles.reviewTop}>
                <div>
                  <strong>{review.name}</strong>
                  <div style={styles.stars}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={16}
                        fill={index < review.rating ? "#EAB308" : "none"}
                        color="#EAB308"
                      />
                    ))}
                  </div>
                </div>

                <span style={styles.status}>
                  {review.status === "pending"
                    ? "Pendente"
                    : review.status === "approved"
                      ? "Aprovada"
                      : "Rejeitada"}
                </span>
              </div>

              <p style={styles.comment}>{review.comment}</p>

              <div style={styles.actions}>
                {review.status !== "approved" && (
                  <button
                    onClick={() => updateReview(review.id, "approved")}
                    style={styles.approve}
                  >
                    <Check size={16} /> Aprovar
                  </button>
                )}

                {review.status !== "rejected" && (
                  <button
                    onClick={() => updateReview(review.id, "rejected")}
                    style={styles.reject}
                  >
                    <X size={16} /> Rejeitar
                  </button>
                )}

                <button
                  onClick={() => deleteReview(review.id)}
                  style={styles.delete}
                >
                  <Trash2 size={16} /> Excluir
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 20,
    background: "#080F1D",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  loginCard: {
    width: "100%",
    maxWidth: 400,
    padding: 32,
    borderRadius: 18,
    background: "#111D30",
    border: "1px solid #263750",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  icon: {
    color: "#60A5FA",
    textAlign: "center",
  },
  heading: {
    margin: 0,
    fontSize: 25,
    color: "#fff",
  },
  muted: {
    margin: "5px 0 15px",
    color: "#94A3B8",
  },
  label: {
    fontSize: 14,
    color: "#CBD5E1",
  },
  input: {
    padding: 14,
    borderRadius: 9,
    border: "1px solid #334155",
    background: "#080F1D",
    color: "#fff",
    fontSize: 16,
  },
  primary: {
    padding: 14,
    border: 0,
    borderRadius: 9,
    background: "#2563EB",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  backLink: {
    color: "#93C5FD",
    textAlign: "center",
    textDecoration: "none",
    fontSize: 14,
  },
  dashboard: {
    minHeight: "100vh",
    padding: "35px 5%",
    background: "#080F1D",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 20,
    marginBottom: 30,
  },
  headerActions: {
    display: "flex",
    gap: 10,
  },
  secondary: {
    padding: "11px 15px",
    border: "1px solid #334155",
    borderRadius: 8,
    background: "#111D30",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 7,
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: 15,
    marginBottom: 35,
  },
  statCard: {
    padding: 20,
    borderRadius: 12,
    background: "#111D30",
    border: "1px solid #263750",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  sectionHeading: {
    fontSize: 21,
    marginBottom: 18,
  },
  reviewList: {
    display: "grid",
    gap: 15,
  },
  reviewCard: {
    padding: 22,
    borderRadius: 12,
    background: "#111D30",
    border: "1px solid #263750",
  },
  reviewTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: 15,
  },
  stars: {
    display: "flex",
    gap: 3,
    marginTop: 8,
  },
  status: {
    color: "#93C5FD",
    fontSize: 13,
  },
  comment: {
    color: "#CBD5E1",
    lineHeight: 1.6,
    margin: "18px 0",
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: 9,
  },
  approve: {
    background: "#166534",
    color: "#fff",
    border: 0,
    borderRadius: 7,
    padding: "9px 12px",
    cursor: "pointer",
    display: "flex",
    gap: 6,
  },
  reject: {
    background: "#92400E",
    color: "#fff",
    border: 0,
    borderRadius: 7,
    padding: "9px 12px",
    cursor: "pointer",
    display: "flex",
    gap: 6,
  },
  delete: {
    background: "#991B1B",
    color: "#fff",
    border: 0,
    borderRadius: 7,
    padding: "9px 12px",
    cursor: "pointer",
    display: "flex",
    gap: 6,
  },
  empty: {
    color: "#94A3B8",
    padding: 25,
    background: "#111D30",
    borderRadius: 10,
  },
  error: {
    color: "#FCA5A5",
    fontSize: 14,
  },
  success: {
    color: "#86EFAC",
    fontSize: 14,
  },
};

