import React,{useEffect, useState} from "react"
import axios from 'axios'
import {Link} from "react-router-dom"

let GetPage=()=>{
    let [users,setUsers]=useState([])
    useEffect(()=>{
        // axios.get("https:/api.github.com/users").then(res=>console.log(res.data))
        let users=axios.get("http://localhost:3030/users").then(res=>setUsers(res.data))
        // console.log(users);    
    })
    function deletes(id){
            console.log(id);
            axios.delete(`http://localhost:3030/users/${id}`).then(res=>console.log(res.data))
        }
    return(
        <div className="get-users-container">
        <h1>Get Users Page</h1>
        <Link to="/add"><button>Add+</button></Link>
        <table className="user-table">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Operation</th>
                </tr>
            </thead>
            <tbody>
                {users.map((res,ind)=>
                <tr key={res.id}>
                    <td>{ind+1}</td>
                    <td>{res.name}</td>
                    <td>{res.username}</td>
                    <td>{res.email}</td>
                    <td>
                        <Link to={`/edit/${res.id}`}><button className="edit-btn">Update</button></Link>
                        <button className="delete-btn" onClick={()=>deletes(`${res.id}`)}>Delete</button>
                    </td>
                </tr>)}
            </tbody>
        </table>
    </div>

    )
}
export default GetPage