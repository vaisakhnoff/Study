import LogoutButton from "../buttons/LogoutButton"
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <h1 className="page-title">User Home</h1>
      <nav className="page-nav">
        <Link className="text-link" to="/profile">Go to Profile</Link>
      </nav>
      <LogoutButton />
    </>
  )

}

export default Home
