import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link
        to="/"
        style={{ color: "var(--text_theme_color)", fontWeight: 600 }}
      >
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
