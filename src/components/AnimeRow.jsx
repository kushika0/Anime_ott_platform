import React, { useEffect, useState, useRef } from "react";
import { fetchAniList } from "../utils/fetchAniList";
import AnimeCard from "./AnimeCard";

const AnimeRow = ({ title, sort }) => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const scrollIntervalRef = useRef(null);

  // Fetch anime list
  useEffect(() => {
    const query = `
      query ($sort: [MediaSort]) {
        Page(perPage: 15) {
          media(type: ANIME, sort: $sort) {
            id
            title { romaji }
            coverImage { large }
          }
        }
      }
    `;

    setLoading(true);
    fetchAniList(query, { sort })
      .then((data) => {
        setAnimes(data.data.Page.media);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching AniList row:", err);
        setLoading(false);
      });
  }, [sort]);

  // Auto-scroll effect with pause on hover
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollStep = 1; // pixels per interval
    const intervalTime = 30; // milliseconds

    const startScrolling = () => {
      scrollIntervalRef.current = setInterval(() => {
        if (!container) return;

        container.scrollLeft += scrollStep;

        // Loop back to start
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
          container.scrollLeft = 0;
        }
      }, intervalTime);
    };

    startScrolling();

    // Pause scrolling on hover
    const handleMouseEnter = () => clearInterval(scrollIntervalRef.current);
    const handleMouseLeave = () => startScrolling();

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearInterval(scrollIntervalRef.current);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [animes]);

  return (
    <div className="container my-5">
      <h2 className="text-white fw-bold mb-3">{title}</h2>

      {loading ? (
        <p className="text-muted">⏳ Loading...</p>
      ) : animes.length === 0 ? (
        <p className="text-danger">⚠️ Could not load anime.</p>
      ) : (
        <div
          ref={scrollRef}
          className="d-flex"
          style={{
            gap: "15px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            paddingBottom: "10px",
            cursor: "grab",
          }}
        >
          {animes.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimeRow;
