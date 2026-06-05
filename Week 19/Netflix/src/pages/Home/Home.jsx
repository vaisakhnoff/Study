import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Hero from '../../components/Hero/Hero' // Import the new component
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'
import { useWatchlist } from '../../context/WatchlistContext'
import './Home.css'

const Home = () => {
  const { watchlist } = useWatchlist();

  return (
    <div className='home'>
      <Navbar/>
      <Hero /> {/* Use the Dynamic Hero here */}
      <div className="more-cards">
        {watchlist.length > 0 && (
          <TitleCards title={"My List"} savedData={watchlist} />
        )}
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"}/>
        <TitleCards title={"Only on Netflix"} category={"popular"}/>
        <TitleCards title={"Upcoming"}  category={"upcoming"}/>
        <TitleCards title={"Top Picks for You"} category={"now_playing"}/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home