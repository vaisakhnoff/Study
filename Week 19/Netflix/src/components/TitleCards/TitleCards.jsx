import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'
import { fetchTMDB } from '../../api/tmdb'

const TitleCards = ({ title, category, savedData }) => {
  const [fetchedData, setFetchedData] = useState([])
  const cardsRef = useRef(null)

  // Use savedData if provided, otherwise fetched data
  const displayData = savedData ?? fetchedData

  const handleWheel = (e) => {
    e.preventDefault()
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += e.deltaY
    }
  }

  useEffect(() => {
    let active = true

    // Fetch only if savedData is not provided
    if (!savedData) {
      fetchTMDB(
        `/movie/${category ?? 'now_playing'}?language=en-US&page=1`
      )
        .then((res) => {
          if (active) {
            setFetchedData(res.results || [])
          }
        })
        .catch((err) => {
          console.error('TitleCards fetch error:', err)
        })
    }

    const el = cardsRef.current
    if (el) {
      el.addEventListener('wheel', handleWheel)
    }

    return () => {
      active = false
      if (el) {
        el.removeEventListener('wheel', handleWheel)
      }
    }
  }, [category, savedData])

  return (
    <div className="title-cards">
      <h2>{title ?? 'Popular on Netflix'}</h2>

      <div className="card-list" ref={cardsRef}>
        {displayData.map((card) => (
          <Link to={`/movie/${card.id}`} className="card" key={card.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path || card.poster_path}`}
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default TitleCards
