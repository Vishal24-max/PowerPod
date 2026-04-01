import React, { useState } from "react";

function App() {
  const [goal, setGoal] = useState("");
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(false);

  const goalMap = {
    trading: "stock market trading",
    fitness: "workout fitness",
    coding: "programming coding",
    mindset: "self improvement mindset",
  };

  const fetchPodcasts = async (query) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://listen-api.listennotes.com/api/v2/search?q=${query}&type=episode`,
        {
          headers: {
            "X-ListenAPI-Key": process.env.REACT_APP_LISTEN_API_KEY,
          },
        }
      );

      if (!response.ok) {
        throw new Error("API error");
      }

      const data = await response.json();
      setPodcasts(data.results.slice(0, 5));
    } catch (error) {
      console.error(error);
      alert("Failed to fetch podcasts");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const query = goalMap[goal.toLowerCase()];
    if (!query) {
      alert("Enter valid goal (trading, fitness, coding, mindset)");
      return;
    }
    fetchPodcasts(query);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎧 PowerPod</h1>
      <p>Find podcasts based on your goals 🚀</p>

      <input
        type="text"
        placeholder="Enter goal (trading, fitness...)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={handleSearch} style={{ padding: "8px" }}>
        Search
      </button>

      {loading && <p>Loading podcasts...</p>}

      <div style={{ marginTop: "20px" }}>
        {podcasts.map((pod) => (
          <div
            key={pod.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{pod.title_original}</h3>

            <p>
              {pod.description_original
                ? pod.description_original.slice(0, 120) + "..."
                : "No description"}
            </p>

            <p>
              ⏱ Duration: {Math.floor(pod.audio_length_sec / 60)} min
            </p>

            <p>💡 Great for: {goal}</p>

            <a
              href={pod.listennotes_url}
              target="_blank"
              rel="noreferrer"
            >
              🎧 Listen Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;