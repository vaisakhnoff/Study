import React from 'react';

const ProfileCard = ({name,email}) => {
    return (
        <div className='profile_card'>
            <h1>{name}</h1>
            <p>{email}</p>
        </div>
    );
}

export default ProfileCard;
