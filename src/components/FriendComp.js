import React from "react";


const FriendComp = ({ fname, email, contact, city }) => {
    return (
        <div>
            <div><h1>Creating functional comp</h1></div>
            <h3>First Name: {fname} </h3>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Contact:</strong> {contact}</p>
            <p><strong>City:</strong> {city}</p>
        </div>
    );
};


export default FriendComp;
