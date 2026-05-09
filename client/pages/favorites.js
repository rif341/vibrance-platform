import { useEffect, useState } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  // 🔥 Fetch favorites from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/favorites")
      .then((res) => res.json())
      .then((data) => setFavorites(data))
      .catch((err) => console.error(err));
  }, []);

  // ❌ Remove favorite
  const removeFavorite = async (id) => {
    await fetch(`http://localhost:5000/api/favorites/${id}`, {
      method: "DELETE",
    });

    setFavorites(favorites.filter((item) => item._id !== id));
  };

  return (
    <div className="container">
      <h2>❤️ Favorites Page</h2>

      {favorites.length === 0 ? (
        <p>No saved articles yet.</p>
      ) : (
        favorites.map((item) => (
          <div key={item._id} className="card">
            <h3>{item.title}</h3>
            <p>{item.summary}</p>

            <p>
              Positivity: {(item.sentimentScore * 100).toFixed(0)}%
            </p>

            {/* ❌ Remove button */}
            <button
              onClick={() => removeFavorite(item._id)}
              style={{
                marginTop: "10px",
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ❌ Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}