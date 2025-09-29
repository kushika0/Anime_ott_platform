import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchAniList } from "../utils/fetchAniList";

const AnimeDetails = () => {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title { romaji english }
          description
          coverImage { extraLarge }
          bannerImage
          episodes
          status
          averageScore
          genres
          format
          season
          seasonYear
          trailer { id site }
        }
      }
    `;

    fetchAniList(query, { id: Number(id) })
      .then((data) => {
        setAnime(data.data.Media);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-white p-5">⏳ Loading...</div>;
  if (!anime) return <div className="text-danger p-5">⚠️ Anime not found</div>;

  return (
    <div style={{ backgroundColor: "#0d0d0d", color: "white", minHeight: "100vh" }}>
      {/* Banner */}
      <div
        style={{
          backgroundImage: `url(${anime.bannerImage || anime.coverImage.extraLarge || "https://via.placeholder.com/1920x600"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "50vh",
          filter: "brightness(0.5)",
        }}
      />

      <div className="container py-5">
        {/* Title */}
        <h1 className="fw-bold mb-3">{anime.title.english || anime.title.romaji}</h1>

        {/* Badges */}
        <div className="mb-3 d-flex flex-wrap gap-2">
          <span className="badge bg-danger">{anime.format || "N/A"}</span>
          <span className="badge bg-warning text-dark">⭐ {anime.averageScore || "N/A"}</span>
          {anime.genres?.map((genre, i) => (
            <span key={i} className="badge bg-secondary">{genre}</span>
          ))}
          <span className="badge bg-info text-dark">
            {anime.season} {anime.seasonYear || ""}
          </span>
        </div>

        {/* Description */}
        <p style={{ lineHeight: "1.6", marginBottom: "20px" }}>
          {anime.description
            ? anime.description.replace(/<[^>]*>?/gm, "")
            : "No description available."}
        </p>

        {/* Info Row */}
        <div className="d-flex gap-4 flex-wrap mb-4">
          <div><strong>Episodes:</strong> {anime.episodes || "N/A"}</div>
          <div><strong>Status:</strong> {anime.status || "N/A"}</div>
          <div><strong>Quality:</strong> HD</div>
        </div>

        {/* Trailer Button */}
        {anime.trailer?.site === "youtube" ? (
          <a
            href={`https://www.youtube.com/watch?v=${anime.trailer.id}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-danger btn-lg"
          >
            ▶ Watch Trailer
          </a>
        ) : (
          <button className="btn btn-secondary btn-lg" disabled>
            ❌ Trailer Not Available
          </button>
        )}
      </div>

      {/* Styles */}
      <style>{`
        .badge {
          font-size: 0.85rem;
          padding: 0.4em 0.7em;
          transition: transform 0.2s;
        }
        .badge:hover { transform: scale(1.1); }
        @media (max-width: 768px) {
          h1 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default AnimeDetails;
