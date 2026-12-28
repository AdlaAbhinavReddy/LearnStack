import { useState, useEffect } from "react";

const FALLBACK_THUMB = "https://placehold.co/320x180?text=No+Thumbnail";

function PlaylistCard({ resource }) {
  const [info, setInfo] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/resource/${resource.type}/${resource.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("failed");
        }
        return res.json();
      })
      .then((data) => setInfo(data))
      .catch(() => setFailed(true));
  }, [resource.type, resource.id]);

  // if the api fails we still build the link ourselves
  let link = "https://www.youtube.com/watch?v=" + resource.id;
  if (resource.type === "playlist") {
    link = "https://www.youtube.com/playlist?list=" + resource.id;
  }
  if (info) {
    link = info.link;
  }

  let thumbnail = FALLBACK_THUMB;
  if (info && info.thumbnail) {
    thumbnail = info.thumbnail;
  }

  // different colour for each level
  let badgeClass = "bg-success";
  if (resource.level === "Intermediate") {
    badgeClass = "bg-warning text-dark";
  } else if (resource.level === "Advanced") {
    badgeClass = "bg-danger";
  }

  return (
    <div className="card h-100">
      <a href={link} target="_blank" rel="noreferrer">
        <img
          src={thumbnail}
          className="card-img-top"
          alt={resource.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = FALLBACK_THUMB;
          }}
        />
      </a>
      <div className="card-body">
        <span className={"badge mb-2 " + badgeClass}>{resource.level}</span>
        <h5 className="card-title">{resource.title}</h5>
        <p className="card-text text-muted">by {resource.channel}</p>

        {failed && (
          <p className="text-danger small">
            Could not load details, but the link still works.
          </p>
        )}

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary"
        >
          Watch on YouTube
        </a>
      </div>
    </div>
  );
}

export default PlaylistCard;