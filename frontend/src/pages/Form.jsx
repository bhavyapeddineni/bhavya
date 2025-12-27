import {useState} from "react";
function Form(){
    const [name, setName]=useState("");
    return (
        <>
            <input
                type="text"
                placeholder="enter name"
                onchange={(e)=> setNAme(e.target.value)}
            />
            <hr />
            <input type="password" placeholder="enter password" />
                   <hr />
            <input type="email" placeholder="email id"/>
            <p>your name:{name}</p>
        </>
    );
}
export default Form;