import React, { useEffect, useState } from "react";
import { fetchAniList } from "../utils/fetchAniList";

const Hero = () => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = `
      query {
        Page(perPage: 5) {
          media(type: ANIME, sort: POPULARITY_DESC) {
            id
            title { romaji }
            description
            genres
            bannerImage
            coverImage { extraLarge }
            trailer { id site }
            seasonYear
            averageScore
            format
          }
        }
      }
    `;

    fetchAniList(query)
      .then((data) => {
        setAnimes(data.data.Page.media);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching from AniList:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 text-white">
        ⏳ Loading Hero Section...
      </div>
    );
  }

  return (
    <div id="home"> {/* Added id for navbar smooth scroll */}
      <div
        id="animeCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="6000"
      >
        <div className="carousel-inner">
          {animes.map((anime, index) => (
            <div key={anime.id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
              {/* Background */}
              <img
                src={anime.bannerImage || anime.coverImage.extraLarge}
                alt={anime.title.romaji}
                className="d-block w-100"
                style={{ 
                  height: "calc(100vh - 70px)", // adjusted for navbar height
                  objectFit: "cover", 
                  filter: "brightness(0.4)" 
                }}
              />

              {/* Overlay */}
              <div
                className="carousel-caption text-start"
                style={{ top: "20%", left: "8%", right: "auto", maxWidth: "700px" }}
              >
                <h1 className="fw-bold">{anime.title.romaji}</h1>

                <div className="mb-2">
                  <span className="badge bg-danger me-2">{anime.format}</span>
                  <span className="text-warning fw-bold">⭐ {anime.averageScore || "N/A"}</span>
                  <span className="ms-2 text-light">{anime.genres?.join(", ")}</span>
                </div>

                <p className="lead">
                  {anime.description?.replace(/<[^>]*>?/gm, "").slice(0, 200)}...
                </p>

                <div className="d-flex gap-4 mb-3">
                  <div>
                    <strong>Rating</strong>
                    <p className="m-0">PG 13</p>
                  </div>
                  <div>
                    <strong>Release</strong>
                    <p className="m-0">{anime.seasonYear || "N/A"}</p>
                  </div>
                  <div>
                    <strong>Quality</strong>
                    <p className="m-0">HD</p>
                  </div>
                </div>

                {anime.trailer ? (
                  <a
                    href={anime.trailer.site === "youtube"
                      ? `https://www.youtube.com/watch?v=${anime.trailer.id}`
                      : anime.trailer.id}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-danger btn-lg px-4 me-3"
                  >
                    ▶ WATCH NOW
                  </a>
                ) : (
                  <button className="btn btn-secondary btn-lg px-4" disabled>
                    ❌ Trailer Not Available
                  </button>
                )}

                <button className="btn btn-outline-light btn-lg">♡ Add to Watchlist</button>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#animeCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon position-absolute top-50 start-0 translate-middle-y"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#animeCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon position-absolute top-50 end-0 translate-middle-y"></span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
