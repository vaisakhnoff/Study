import React, { useEffect, useRef, useState } from 'react'
import '../Navbar/Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Navbar = () => {

  const navRef = useRef()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    const handleScroll = () => {

      if (navRef.current) {
        if (window.scrollY >= 90) {
          navRef.current.classList.add('nav-dark')
        } else {
          navRef.current.classList.remove('nav-dark')
        }
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        {/* Added Link to logo to return home */}
        <Link to="/"><img src={logo} alt='Netflix Logo'/></Link>

        <button
          className="hamburger"
          aria-label="Open menu"
          onClick={() => setMobileOpen(prev => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul>
            <li><Link to="/" className='nav-link'>Home</Link></li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li><Link to="/watchlist" className='nav-link'>My List</Link></li>
            <li>Browse My Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="Search" className='icons' />
        <h3>{user?.displayName || 'Children'}</h3>
         <img src={bell_icon} alt="Notifications" className='icons' />
        <div className="navbar-profile">
          <img src={profile_img} alt="Profile" className='profile' />
          <img src={caret_icon} alt="Caret" className='icons' />
          <div className="dropdown">
            <p onClick={() => { logout() }}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>

      {/* Mobile nav for navbar-left */}
      {mobileOpen && (
        <div className="mobile-nav" role="dialog" aria-modal="true">
          <ul>
            <li><Link to="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
            <li><a onClick={() => setMobileOpen(false)}>TV Shows</a></li>
            <li><a onClick={() => setMobileOpen(false)}>Movies</a></li>
            <li><a onClick={() => setMobileOpen(false)}>New & Popular</a></li>
            <li><Link to="/watchlist" onClick={() => setMobileOpen(false)}>My List</Link></li>
            <li><a onClick={() => setMobileOpen(false)}>Browse My Languages</a></li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar