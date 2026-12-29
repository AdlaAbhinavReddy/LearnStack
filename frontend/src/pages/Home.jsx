import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/roadmaps")
      .then((res) => res.json())
      .then((data) => {
        setTopics(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load topics. Is the server running?");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      <h2 className="page-title">Pick a topic</h2>
      <p className="page-subtitle">
        Free playlists and videos for beginners, all in one place.
      </p>

      <div className="row g-3">
        {topics.map((topic) => (
          <div className="col-md-6" key={topic.slug}>
            <div className="card-box">
              <h3>{topic.title}</h3>
              <p className="card-desc">{topic.description}</p>
              <p className="card-meta">{topic.resources.length} resources</p>
              <Link to={"/roadmap/" + topic.slug} className="btn-brown">
                View Roadmap →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;