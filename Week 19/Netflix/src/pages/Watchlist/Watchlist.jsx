import React from 'react';
import { useWatchlist } from '../../context/WatchlistContext';
import Navbar from '../../components/Navbar/Navbar';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Watchlist.css';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  const handleRemove = (id) => {
    removeFromWatchlist(id);
    toast.success("Removed from your watchlist");
  };

  return (
    <div className='watchlist-page'>
      <Navbar />
      <div className='watchlist-container'>
        <h1>My Watchlist</h1>
        
        {watchlist.length === 0 ? (
          <div className="empty-msg">
             <p>Your watchlist is empty. Start adding movies from the Home page!</p>
             <Link to="/" className="back-home">Browse Movies</Link>
          </div>
        ) : (
          <div className='watchlist-grid'>
            {watchlist.map((movie) => (
              <div key={movie.id} className='watchlist-item'>
                <Link to={`/movie/${movie.id}`} className="watchlist-link">
                  <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />
                  <p>{movie.title}</p>
                </Link>
                
                <button 
                  className="remove-btn" 
                  onClick={() => handleRemove(movie.id)}
                >
                  Remove from List
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;