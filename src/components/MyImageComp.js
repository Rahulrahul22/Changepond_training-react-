import React from "react";


import constData from "../shared/constant/constantfile";

const MyImagesComp = () => {
    return(
        <div>
        <h2>This is my Images Component</h2>
        <img src={constData.spiderman} alt='Batman' height='400px' width='500px'/>
        <img src={constData.dog} alt='Spiderman' height='400px' width='500px'/>

        </div>

     )
    
}

export default MyImagesComp;

