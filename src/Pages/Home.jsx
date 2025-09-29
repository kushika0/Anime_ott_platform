import React from "react";
import Hero from "../components/Hero";
import AnimeRow from "../components/AnimeRow";

const Home = () => {
  return (
    <div style={{ backgroundColor: "#0d0d0d", minHeight: "100vh", scrollBehavior: "smooth" }}>
      {/* Hero Section */}
      <Hero />

      {/* Anime Sections */}
      <section id="popular" className="py-5">
        <AnimeRow title="🔥 Popular Anime" sort="POPULARITY_DESC" />
      </section>

      <section id="top-rated" className="py-5">
        <AnimeRow title="⭐ Top Rated" sort="SCORE_DESC" />
      </section>

      <section id="upcoming" className="py-5">
        <AnimeRow title="🎬 Upcoming Anime" sort="START_DATE" />
      </section>

      <section id="airing" className="py-5">
        <AnimeRow title="📺 Currently Airing" sort="TRENDING_DESC" />
      </section>

      {/* Optional Smooth Scroll Links */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default Home;
