export default function Home({ apiStatus }) {
  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>SEI — Sistema Eletrônico de Informações</h1>
        <p style={styles.subtitle}>Gestão de Processos Administrativos</p>

        <div style={styles.statusBox}>
          <span style={styles.statusLabel}>Status da API:</span>
          <span
            style={{
              ...styles.badge,
              background: apiStatus === "ok" ? "#22c55e" : "#ef4444",
            }}
          >
            {apiStatus === "ok" ? "✓ Online" : "✗ Offline"}
          </span>
        </div>
      </div>
    </main>
  );
}

export async function getServerSideProps() {
  let apiStatus = "error";

  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const data = await response.json();
    if (data?.status === "ok") apiStatus = "ok";
  } catch (e) {
    apiStatus = "error";
  }

  return { props: { apiStatus } };
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0f172a",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "12px",
    padding: "48px",
    maxWidth: "480px",
    width: "100%",
    textAlign: "center",
  },
  title: {
    color: "#f1f5f9",
    fontSize: "1.5rem",
    fontWeight: "700",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "1rem",
    marginBottom: "32px",
  },
  statusBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  statusLabel: {
    color: "#cbd5e1",
    fontSize: "0.9rem",
  },
  badge: {
    color: "#fff",
    padding: "4px 14px",
    borderRadius: "999px",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
};
