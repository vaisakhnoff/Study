import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useWatchlist } from "../../context/WatchlistContext";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { fetchTMDB } from "../../api/tmdb";
import "./MovieDetail.css";


const MovieDetail = () => {


  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { watchlist, addToWatchlist } = useWatchlist();

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    fetchTMDB(`/movie/${id}?language=en-US`)
      .then((data) => {
        if (active) setMovie(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleAdd = () => {
    if (!movie) return;

    const exists = watchlist.some((m) => m.id === movie.id);
    if (exists) {
      toast.info("Movie already in your watchlist");
      return;
    }

    addToWatchlist(movie);
    toast.success("Added to your watchlist");
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error || !movie) return <div className="loading">Failed to load movie.</div>;

  return (
    <div className="movie-detail">
      <img
        src={back_arrow_icon}
        alt="Go back"
        className="back-arrow"
        onClick={() => navigate(-1)}
      />

      <div
        className="detail-container"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 40%, transparent),
            url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
          `,
        }}
      >
        <div className="detail-content">
          <h1>{movie.title}</h1>

          <p className="overview">{movie.overview}</p>

          <div className="detail-meta">
            <span className="rating">
              {movie.vote_average?.toFixed(1)} Rating
            </span>
            <span className="release-year">
              {movie.release_date?.split("-")[0]}
            </span>
          </div>

          <div className="detail-btns">
            <button
              className="play-btn"
              onClick={() => navigate(`/player/${movie.id}`)}
            >
              Play Trailer
            </button>

            <button className="watchlist-btn" onClick={handleAdd}>
              + Add to Watchlist
              
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
