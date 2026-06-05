import React, { useState, useEffect } from 'react'
import './Hero.css'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMWE3NjRjYjcyY2U1YjVlYjMwNmE4NDg0MDEzZTQzZSIsIm5iZiI6MTc2Nzk3MDM0MC4zMDIsInN1YiI6IjY5NjExNjI0YjQ4MTRkYmM1ZDU5NWQyNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.t3gOXVpoAGeuWMvdMk5i3waXRZK94QpSps28kYw6sh8'
      }
    };

    fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
      .then(res => res.json())
      .then(res => {

        const randomMovie = res.results[Math.floor(Math.random() * res.results.length)];
        setMovie(randomMovie);
      })
      .catch(err => console.error(err));
      
  }, []); 
  if (!movie) return <div className="hero-placeholder"></div>;

  return (
    <div className="hero">
      <img 
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
        alt={movie.title} 
        className='banner-img' 
      />
      <div className="hero-caption">
        <h1 className='hero-title'>{movie.title || movie.original_title}</h1>
        <p>{movie.overview.length > 200 ? movie.overview.slice(0, 200) + "..." : movie.overview}</p>
        <div className="hero-btns">
          <button className='btn' onClick={() => navigate(`/player/${movie.id}`)}>
            <img src={play_icon} alt="" />Play
          </button>
          <button className='btn dark-btn' onClick={() => navigate(`/movie/${movie.id}`)}>
            <img src={info_icon} alt="" />More Info
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero