import { Link } from "react-router-dom";

const AnimeCard = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.id}`} style={{ textDecoration: "none" }}>
      <div
        className="anime-card"
        style={{
          width: "180px",
          cursor: "pointer",
          borderRadius: "12px",
          overflow: "hidden",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "260px",
            overflow: "hidden",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          }}
        >
          <img
            src={anime.coverImage.large}
            alt={anime.title.romaji}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.3s",
            }}
          />
        </div>

        <div style={{ padding: "8px 0" }}>
          <p
            className="text-white fw-bold"
            style={{
              fontSize: "0.9rem",
              textAlign: "center",
              lineHeight: "1.2rem",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {anime.title.romaji}
          </p>
        </div>
      </div>

      {/* Hover Effects */}
      <style>
        {`
          .anime-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.7);
          }

          .anime-card:hover img {
            transform: scale(1.05);
          }
        `}
      </style>
    </Link>
  );
};

export default AnimeCard;
