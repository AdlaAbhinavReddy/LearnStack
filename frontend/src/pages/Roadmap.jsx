import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import PlaylistCard from "../components/PlaylistCard.jsx";

function Roadmap() {
  const { slug } = useParams();

  const [topic, setTopic] = useState(null);
  const [level, setLevel] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/roadmaps")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.slug === slug);
        setTopic(found);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load this roadmap. Is the server running?");
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!topic) {
    return (
      <div>
        <p>Topic not found.</p>
        <Link to="/" className="back-link">
          Go back home
        </Link>
      </div>
    );
  }

  // filter by level
  let resources = topic.resources;
  if (level !== "All") {
    resources = topic.resources.filter((item) => item.level === level);
  }

  return (
    <div>
      <Link to="/" className="back-link">
        ← All topics
      </Link>

      <h2 className="page-title mt-3">{topic.title}</h2>
      <p className="page-subtitle">{topic.description}</p>

      {topic.practice && (
        <div className="practice-box">
          Practice:{" "}
          <a href={topic.practice.url} target="_blank" rel="noreferrer">
            {topic.practice.title}
          </a>
        </div>
      )}

      <div className="mb-4" style={{ maxWidth: "250px" }}>
        <label className="form-label">Level</label>
        <select
          className="form-select"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      {resources.length === 0 && <p>No resources for this level yet.</p>}

      <div className="row g-3">
        {resources.map((item, index) => (
          <div className="col-md-6" key={item.id}>
            <p className="step-label">Step {index + 1}</p>
            <PlaylistCard resource={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Roadmap;