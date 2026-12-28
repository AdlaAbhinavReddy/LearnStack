const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const roadmaps = require("./roadmaps.json");

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.YOUTUBE_API_KEY;

const FALLBACK_THUMB = "https://placehold.co/320x180?text=No+Thumbnail";

app.use(cors({
  origin: ["http://localhost:5173", process.env.FRONTEND_URL],
}));
app.use(express.json());

// send all topics
app.get("/api/roadmaps", (req, res) => {
  res.json(roadmaps);
});

app.get("/api/resource/:type/:id", async (req, res) => {
  const type = req.params.type;
  const id = req.params.id;

  if (type !== "playlist" && type !== "video") {
    return res.status(400).json({ message: "Type must be playlist or video" });
  }

  const endpoint = type === "playlist" ? "playlists" : "videos";
  const url = "https://www.googleapis.com/youtube/v3/" + endpoint;

  try {
    const response = await axios.get(url, {
      params: {
        part: "snippet",
        id: id,
        key: API_KEY,
      },
    });

    const items = response.data.items;

    if (!items || items.length === 0) {
      return res.status(404).json({ message: "This resource is not available" });
    }

    const snippet = items[0].snippet;
    const thumbs = snippet.thumbnails || {};

    let thumbnail = FALLBACK_THUMB;
    if (thumbs.medium) {
      thumbnail = thumbs.medium.url;
    } else if (thumbs.high) {
      thumbnail = thumbs.high.url;
    } else if (thumbs.default) {
      thumbnail = thumbs.default.url;
    }

    let link = "https://www.youtube.com/watch?v=" + id;
    if (type === "playlist") {
      link = "https://www.youtube.com/playlist?list=" + id;
    }

    res.json({
      title: snippet.title,
      channel: snippet.channelTitle,
      thumbnail: thumbnail,
      link: link,
    });
  } catch (error) {
    console.log("YouTube API error:", error.message);
    res.status(500).json({ message: "Could not load this resource" });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});