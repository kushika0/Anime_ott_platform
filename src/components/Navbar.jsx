import React, { useState, useEffect } from "react";
import SearchResults from "./SearchResults";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() === "") return;
    setSubmittedQuery(searchQuery);
  };

  // Hide search results if search input is cleared
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSubmittedQuery("");
    }
  }, [searchQuery]);

  // Smooth scroll function
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const yOffset = -70; // offset for fixed navbar height
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark px-4"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1100,
          background: "rgba(0,0,0,0.65)",
          backdropFilter: "blur(8px)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          transition: "background 0.3s, backdrop-filter 0.3s",
        }}
      >
        {/* Brand */}
        <a
          className="navbar-brand fw-bold text-danger"
          href="#home"
          onClick={(e) => handleScroll(e, "home")}
          style={{
            fontSize: "1.9rem",
            letterSpacing: "1px",
            transition: "transform 0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          AnimeShip
        </a>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {["Home", "Popular", "Top Rated", "Upcoming", "Airing"].map(
              (item, idx) => (
                <li className="nav-item" key={idx}>
                  <a
                    className="nav-link text-white mx-2"
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    onClick={(e) =>
                      handleScroll(e, item.toLowerCase().replace(" ", "-"))
                    }
                    style={{ transition: "color 0.3s, transform 0.3s" }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#ff4c4c";
                      e.target.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "white";
                      e.target.style.transform = "scale(1)";
                    }}
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>

          {/* Search */}
          <form className="d-flex ms-3" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search Anime"
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                transition: "background 0.3s, border 0.3s, transform 0.3s",
              }}
              onFocus={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.25)";
                e.target.style.border = "1px solid #ff4c4c";
                e.target.style.transform = "scale(1.02)";
              }}
              onBlur={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.15)";
                e.target.style.border = "1px solid rgba(255,255,255,0.3)";
                e.target.style.transform = "scale(1)";
              }}
            />
            <button
              className="btn btn-danger"
              type="submit"
              style={{ transition: "transform 0.3s" }}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              Search
            </button>
          </form>
        </div>
      </nav>

      {/* Search Results */}
      {submittedQuery && <SearchResults query={submittedQuery} />}
    </>
  );
};

export default Navbar;
