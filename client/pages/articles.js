import { useEffect, useState } from "react";
import { demoArticles } from "../data/demoData";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [message, setMessage] = useState("");
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setArticles(demoArticles);
    }, 500);
  }, []);

  // ❤️ Add to Favorites
  const addToFavorites = async (article) => {
    try {
      await fetch("http://localhost:5000/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(article)
      });

      // update UI
      setSavedIds([...savedIds, article._id]);
      setMessage("Added to favorites ❤️");

      setTimeout(() => setMessage(""), 2000);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="container">
      <h1>🤖 AI Curated Articles</h1>

      {/* Message */}
      {message && (
        <p style={{ color: "#22c55e", marginBottom: "10px" }}>
          {message}
        </p>
      )}

      {/* Loading */}
      {articles.length === 0 && <p>Loading...</p>}

      {/* Articles */}
      {articles.map((a) => (
        <div key={a._id} className="card">
          <h3>{a.title}</h3>
          <p>{a.summary}</p>

          <p>
            Positivity: {(a.sentimentScore * 100).toFixed(0)}%
          </p>

          {/* ❤️ Save Button */}
          <button
            onClick={() => addToFavorites(a)}
            disabled={savedIds.includes(a._id)}
            style={{
              marginTop: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              background: savedIds.includes(a._id)
                ? "#16a34a"
                : "#f97316",
              color: "white",
              cursor: "pointer"
            }}
          >
            {savedIds.includes(a._id) ? "Saved ✅" : "❤️ Save"}
          </button>
        </div>
      ))}
    </div>
  );
}