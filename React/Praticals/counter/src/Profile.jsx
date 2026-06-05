import React from 'react';

const Profile = ({user}) => {

    const emailText = `Email : ${user.email} `
    return (
        <div>
            <h1>{user.name}</h1>;

            <p>{emailText}</p>
        </div>
    );
}

export default Profile;
