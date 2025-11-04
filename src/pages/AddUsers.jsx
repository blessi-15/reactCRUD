import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

let AddUsers=()=>{
    let [users,setUsers]=useState({username:"",email:"",name:""})
    let change=(e)=>{
        
        setUsers({ ...users, [e.target.name]: e.target.value })
    }
    let x=useNavigate();
    console.log(users);
    function sendUsers(e){
        e.preventDefault();
        axios.post("http://localhost:3030/users",users).then(()=>x("/"))
    }
    
    return (
        <>
        <div className="add-users-container">
            <h1>Welocome to Addusers Page</h1>
            <form>
                <input type="text" name="name" onChange={change} placeholder="enter your name"/>
                <input type="text" name="username" onChange={change} placeholder="enter full name"/>
                <input type="email" name="email" onChange={change} placeholder="enter emailid"/>
                <button onClick={sendUsers}>Submit</button>
            </form>
        </div>

        </>
    )
}

export default AddUsers