import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/roadmaps`)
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
      <h2>Pick a topic</h2>
      <p className="text-muted">
        Free playlists and videos for beginners, all in one place.
      </p>

      <div className="row">
        {topics.map((topic) => (
          <div className="col-md-4 mb-4" key={topic.slug}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{topic.title}</h5>
                <p className="card-text">{topic.description}</p>
                <p className="text-muted small">
                  {topic.resources.length} resources
                </p>
                <Link to={"/roadmap/" + topic.slug} className="btn btn-primary">
                  View Roadmap
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;