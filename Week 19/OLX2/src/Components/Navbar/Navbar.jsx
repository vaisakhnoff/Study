import React from 'react';
import './Navbar.css';

// Asset Imports
import Logo from '../../assets/olx_logo.svg'; // Make sure this matches your file name
import SearchIcon from '../../assets/search.svg';
import ArrowIcon from '../../assets/arrow-down.svg';
import FavoriteIcon from '../../assets/favorite.svg';
import ChatIcon from '../../assets/chat.svg';
import NotificationIcon from '../../assets/notification.svg';
import Avatar from '../../assets/avatar.png';

import { useAuth } from '../../Contexts/useAuth';
import { signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase';
import { useNavigate } from 'react-router-dom';

function Navbar({ setShowLogin, setShowSell }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSellClick = () => {
        if (user) {
            setShowSell(true);
        } else {
            setShowLogin(true);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (err) {
            console.error('Logout failed', err);
        }
    };

    return (
        <div className='navbarParent'>
            <div className='navbarChild'>
                
                {/* 1. Logo Section */}
                <div className='logoSection' onClick={() => navigate('/')}>
                    <img src={Logo} alt="OLX Logo" className="logoImg" />
                </div>

                {/* 2. Location Search (Left) */}
                <div className='locationSearch'>
                    <img src={SearchIcon} alt="" className="searchIcon" />
                    <input type="text" placeholder='India' defaultValue="India" />
                    <img src={ArrowIcon} alt="" className="arrowIcon" />
                </div>

                {/* 3. Main Product Search (Center) */}
                <div className='productSearch'>
                    <input type="text" placeholder='Find Cars, Mobile Phones and more...' />
                    <div className='searchButton'>
                        <img src={SearchIcon} alt="Search" />
                    </div>
                </div>

              

                {/* 5. User Actions (Wishlist, Chat, Notifications) */}
                {user ? (
                    <div className='userActions'>
                        <div className='actionItem'>
                            <img src={FavoriteIcon} alt="Wishlist" />
                            <span>Wishlist</span>
                        </div>
                        <div className='actionItem3'>
                            <img src={ChatIcon} alt="Chat" />
                            <span>Chat</span>
                        </div>
                       
                        
                        {/* Avatar & Dropdown */}
                        <div className='profileSection'>
                            <img src={Avatar} alt="User" className="userAvatar" />
                            <img src={ArrowIcon} alt="" className="arrowIcon" />
                            
                            {/* Dropdown Menu */}
                            <div className="dropdownMenu">
                                <div className="greeting">Hello, {user.displayName || 'User'}</div>
                                <div className="menuItem" onClick={() => navigate('/my-ads')}>My Ads</div>
                                <div className="menuItem" onClick={handleLogout}>Logout</div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='loginSection'>
                        <span onClick={() => setShowLogin(true)}>Login</span>
                    </div>
                )}

                {/* 6. The Colorful Sell Button */}
                <div className='sellButtonWrapper' onClick={handleSellClick}>
                    <div className="sellButtonBody">
                        <span className="plus">+</span>
                        <span>SELL</span>
                    </div>
                </div>

                 <div className='actionItem2'>
                            <img src={NotificationIcon} alt="Notifications" className="bellIcon" />
                        </div>

            </div>
        </div>
    );
}

export default Navbar;