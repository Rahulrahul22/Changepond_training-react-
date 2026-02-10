

import React, { useState } from 'react'

const UseStateComp = () => {
    const [count,setCount] =useState(0);
    const [name,setName]=useState("rahul");
    const [course,setCourse]=useState(["react","java","python","mysql"]);

    const updatecount=()=>{
        setCount(count+1)
    }
    return (
        <div>
            <h2>This is UseStateComp</h2>
            <p>count:<strong>{count}</strong></p>
            <button type='button' onClick={()=>updatecount()}>count++</button>
            <button type='button' onClick={()=>setCount(count+1)}>count++</button>
              <button type='button' onClick={()=>setName("rahul rahul")}>changename</button>
            <ul>
                {
                    course.map((getValue,index)=>{
                        return <li key={index}>{value}</li>
                    
                    })
}
            </ul>
        </div>



    )
}

export default UseStateComp
