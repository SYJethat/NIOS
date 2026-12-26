export default function BackendHomePage() {
  const endpoints = [
    { method: "GET", path: "/api/health", desc: "Service health & SQLite/JSON data store counts" },
    { method: "GET", path: "/api/categories", desc: "All 16 organized NIOS categories with page counts" },
    { method: "GET", path: "/api/navigation", desc: "Full NIOS website navigation menu tree" },
    { method: "GET", path: "/api/pages?category=&language=&q=&page=1&limit=20", desc: "Paginated pages" },
    { method: "GET", path: "/api/pages/[id]", desc: "Full page detail with related documents, images & videos" },
    { method: "GET", path: "/api/documents?category=&type=&ext=&q=&page=1&limit=20", desc: "Paginated documents" },
    { method: "GET", path: "/api/media?media_type=&category=&page=1&limit=20", desc: "Paginated media assets" },
    { method: "GET", path: "/api/notifications?type=&q=&page=1&limit=20", desc: "Notifications, circulars, recruitment & tenders" },
    { method: "GET", path: "/api/academics?subcategory=&q=&page=1&limit=20", desc: "Academic programmes & study materials" },
    { method: "GET", path: "/api/videos?platform=&q=&page=1&limit=20", desc: "Video catalog" },
    { method: "GET", path: "/api/external-links?link_type=&domain=&page=1&limit=20", desc: "External links & subdomains" },
    { method: "GET", path: "/api/search?q=...&type=page|document&category=&page=1&limit=20", desc: "SQLite FTS5 full-text search" },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>NIOS Next.js Backend API</h1>
      <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>
        Standalone Next.js App Router API backed by <code>db/nios_organized.db</code> (SQLite + FTS5) and <code>data/</code> JSON store.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#1e293b", borderRadius: 8, overflow: "hidden" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #334155" }}>
            <th style={{ padding: "0.75rem 1rem" }}>Method</th>
            <th style={{ padding: "0.75rem 1rem" }}>Endpoint</th>
            <th style={{ padding: "0.75rem 1rem" }}>Description</th>
          </tr>
        </thead>
        <tbody>
          {endpoints.map((ep) => (
            <tr key={ep.path} style={{ borderBottom: "1px solid #334155" }}>
              <td style={{ padding: "0.65rem 1rem", color: "#38bdf8", fontWeight: 600 }}>{ep.method}</td>
              <td style={{ padding: "0.65rem 1rem", fontFamily: "monospace", fontSize: "0.9rem" }}>{ep.path}</td>
              <td style={{ padding: "0.65rem 1rem", color: "#cbd5e1" }}>{ep.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
