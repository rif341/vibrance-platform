export default function Navbar() {
  return (
    <div style={{
      padding: "1rem 2rem",
      borderBottom: "1px solid #333",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h2 style={{ margin: 0 }}>🌿 Vibrance</h2>

      <div>
        <a href="/">Home</a> |{" "}
        <a href="/articles">Articles</a> |{" "}
        <a href="/favorites">Favorites</a> |{" "}
        <a href="/profile">Profile</a>
      </div>
    </div>
  );
}