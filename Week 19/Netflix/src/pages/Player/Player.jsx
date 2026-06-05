import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {

const {id} = useParams();

const naviate = useNavigate()

  const [apiData,setApiData] =useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMWE3NjRjYjcyY2U1YjVlYjMwNmE4NDg0MDEzZTQzZSIsIm5iZiI6MTc2Nzk3MDM0MC4zMDIsInN1YiI6IjY5NjExNjI0YjQ4MTRkYmM1ZDU5NWQyNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.t3gOXVpoAGeuWMvdMk5i3waXRZK94QpSps28kYw6sh8'
  }
};


useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));

},[])


  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{naviate(-2)}} />
      <iframe width='90%' height='90%' 
      src={`https://www.youtube.com/embed/${apiData.key}`} 
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
