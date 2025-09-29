import React, { useEffect, useState } from "react";
import { fetchAniList } from "../utils/fetchAniList";

const SearchResults = ({ query }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnimeId, setSelectedAnimeId] = useState(null);
  const [animeDetails, setAnimeDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch search results
  useEffect(() => {
    if (!query || selectedAnimeId) return;
    setLoading(true);

    const gqlQuery = `
      query ($search: String) {
        Page(perPage: 12) {
          media(search: $search, type: ANIME) {
            id
            title { romaji }
            coverImage { large }
          }
        }
      }
    `;

    fetchAniList(gqlQuery, { search: query })
      .then((res) => {
        setResults(res.data.Page.media);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Search error:", err);
        setLoading(false);
      });
  }, [query, selectedAnimeId]);

  // Fetch details for selected anime
  useEffect(() => {
    if (!selectedAnimeId) return;
    setDetailsLoading(true);

    const gqlQuery = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title { romaji }
          coverImage { large }
          description
          episodes
          genres
          season
          seasonYear
        }
      }
    `;

    fetchAniList(gqlQuery, { id: selectedAnimeId })
      .then((res) => {
        setAnimeDetails(res.data.Media);
        setDetailsLoading(false);
      })
      .catch((err) => {
        console.error("❌ Details fetch error:", err);
        setDetailsLoading(false);
      });
  }, [selectedAnimeId]);

  if (!query) return null;

  // Render anime details view
  if (selectedAnimeId) {
    if (detailsLoading || !animeDetails) {
      return <p className="text-white mt-5">⏳ Loading details...</p>;
    }

    return (
      <div
        className="container my-5 p-4 rounded-4 text-white"
        style={{
          background: "linear-gradient(135deg, rgba(20,20,20,0.95), rgba(0,0,0,0.85))",
          boxShadow: "0 15px 35px rgba(0,0,0,0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <button
          className="btn btn-outline-light mb-3"
          onClick={() => setSelectedAnimeId(null)}
        >
          ← Back to Results
        </button>

        <div className="d-flex flex-column flex-md-row gap-4 align-items-start">
          <img
            src={animeDetails.coverImage.large}
            alt={animeDetails.title.romaji}
            className="rounded-3 shadow-lg"
            style={{ width: "250px", objectFit: "cover" }}
          />
          <div>
            <h2 className="mb-3">{animeDetails.title.romaji}</h2>
            <p dangerouslySetInnerHTML={{ __html: animeDetails.description }} />
            <ul className="list-unstyled mt-3">
              <li><strong>Episodes:</strong> {animeDetails.episodes || "N/A"}</li>
              <li><strong>Genres:</strong> {animeDetails.genres?.join(", ")}</li>
              <li><strong>Season:</strong> {animeDetails.season} {animeDetails.seasonYear}</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Render search results view
  return (
    <div
      className="container my-5 p-4 rounded-4"
      style={{
        background: "linear-gradient(to bottom right, rgba(0,0,0,0.9), rgba(20,20,20,0.8))",
        boxShadow: "0 15px 35px rgba(0,0,0,0.7)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.1)",
        zIndex: 100,
      }}
    >
      <h2 className="text-white mb-4">🔍 Results for "{query}"</h2>

      {loading ? (
        <p className="text-muted">⏳ Loading results...</p>
      ) : results.length === 0 ? (
        <p className="text-warning">⚠️ No results found.</p>
      ) : (
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {results.map((anime) => (
            <div
              key={anime.id}
              className="anime-card rounded-3 overflow-hidden shadow-lg"
              style={{
                width: "180px",
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onClick={() => setSelectedAnimeId(anime.id)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(255,76,76,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <img
                src={anime.coverImage.large}
                alt={anime.title.romaji}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                  transition: "transform 0.3s",
                }}
              />
              <p className="text-white mt-2 text-center fw-medium" style={{ fontSize: "0.95rem" }}>
                {anime.title.romaji}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
