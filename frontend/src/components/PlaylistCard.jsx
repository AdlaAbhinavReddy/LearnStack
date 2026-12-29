import { useState, useEffect } from "react";

const FALLBACK_THUMB = "https://placehold.co/320x180?text=No+Thumbnail";

function PlaylistCard({ resource }) {
  const [info, setInfo] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/resource/" + resource.type + "/" + resource.id)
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

  return (
    <div className="card-box">
      <a href={link} target="_blank" rel="noreferrer">
        <img
          src={thumbnail}
          className="thumb"
          alt={resource.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = FALLBACK_THUMB;
          }}
        />
      </a>

      <span className={"level-badge level-" + resource.level}>
        {resource.level}
      </span>
      <h3>{resource.title}</h3>
      <p className="card-desc">by {resource.channel}</p>

      {failed && (
        <p className="text-danger small">
          Could not load details, but the link still works.
        </p>
      )}

      <a href={link} target="_blank" rel="noreferrer" className="btn-brown">
        Watch on YouTube →
      </a>
    </div>
  );
}

export default PlaylistCard;