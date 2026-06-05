

import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {

  const data = [
    {id : 1, name : "Vaisakh N" , email : "vaisakhnofficial@gmail.com"},
        {id : 2, name : "Vivek N " , email : "viveknofficial@gmail.com"}

  ]

  return (
    <>
    {
      data.map((user)=>(
        <ProfileCard
        key={user.id}
        name={user.name}
        email={user.email}
        />
      ))
    }
    </>
  )
}

export default App
