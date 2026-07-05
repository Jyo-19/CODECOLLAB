function Home() {
  return (
    <div className="home-container">
      <h1>Collaborative Coding Platform</h1>
      <p>
        Code together in real-time, practice programming, and collaborate with your team.
      </p>

      <div className="home-buttons">
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </div>
    </div>
  );
}

export default Home;