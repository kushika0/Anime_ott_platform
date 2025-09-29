import React from "react";

const AnimeModal = ({ anime, onClose }) => {
  if (!anime) return null;

  return (
    <div
      className="anime-modal"
      onClick={onClose} // click outside to close
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
        overflowY: "auto",
        animation: "fadeIn 0.3s",
      }}
    >
      <div
        className="modal-dialog"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
        style={{
          maxWidth: "800px",
          width: "90%",
          backgroundColor: "#1c1c1c",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.7)",
          animation: "scaleUp 0.3s",
        }}
      >
        <div className="modal-header d-flex justify-content-between align-items-center p-3 border-bottom border-secondary">
          <h5 className="modal-title text-white m-0">{anime.title.romaji}</h5>
          <button
            className="btn-close btn-close-white"
            onClick={onClose}
          ></button>
        </div>

        <div className="modal-body p-3 text-white">
          <img
            src={anime.bannerImage || anime.coverImage.large}
            alt={anime.title.romaji}
            className="img-fluid mb-3"
            style={{ borderRadius: "10px", maxHeight: "400px", objectFit: "cover" }}
          />

          <p style={{ lineHeight: "1.6", fontSize: "0.95rem" }}>
            {anime.description
              ? anime.description.replace(/<[^>]*>?/gm, "")
              : "No description available."}
          </p>

          {anime.trailer?.site === "youtube" && (
            <a
              href={`https://www.youtube.com/watch?v=${anime.trailer.id}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-danger mt-3"
            >
              ▶ Watch Trailer
            </a>
          )}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes scaleUp {
          from { transform: scale(0.9); opacity: 0 }
          to { transform: scale(1); opacity: 1 }
        }
      `}</style>
    </div>
  );
};

export default AnimeModal;
  