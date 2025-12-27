import {useState} from "react";
function Count(){
    const [value,setVAlue]=useState(0);
    return(
        <>
            <p>count:{value}</p>
            <button onClick={()=>setVAlue(value+1)}>Increase</button>
            <button onClick={()=>setVAlue(value-1)}>decrease</button>
            <button onClick={()=>setVAlue(value-value)}>reset</button>
        </>
       
    )
}
export default Count;