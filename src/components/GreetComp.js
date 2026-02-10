import React, { useState } from 'react'

const GreetComp = () => {
    const[data,setData]=useState()
    return (
        <div>
            {/* Good Afternoon All My Dear Friends
            <input type="text" placeholder="Enter user name" name="username" id="userid"/>
            
            <img title="Spiderman" src='https://www.pinterest.com/pin/566890671822592327/'></img> */}
            <button onClick={()=>setData("upadated Data")}>Update data</button>
     <h1>{data}</h1>
 
        </div>
    )
}

export default GreetComp
