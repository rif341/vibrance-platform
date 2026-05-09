export default function Profile() {
  return (
    <div className="container">
      <div className="profile-card">

        {/* Avatar */}
        <img
          src="https://api.dicebear.com/7.x/adventurer/svg?seed=Rifatul"
          alt="User"
          className="avatar"
        />

        {/* Name */}
        <h2>👤 Rifatul Alam</h2>

        {/* Subtitle */}
        <p className="subtitle">
          AI Enthusiast & Content Explorer 🚀
        </p>

        {/* Stats */}
        <div className="profile-stats">
          <div>
            <h3>12</h3>
            <p>Favorites</p>
          </div>

          <div>
            <h3>24</h3>
            <p>Articles Read</p>
          </div>

          <div>
            <h3>8</h3>
            <p>Bookmarks</p>
          </div>
        </div>

        {/* Bio */}
        <p className="bio">
          Passionate about AI, mental wellness, and productivity.
          Loves exploring curated articles and building cool projects.
        </p>

      </div>
    </div>
  );
}