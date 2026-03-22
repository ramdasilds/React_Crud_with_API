import React,{useState,useEffect} from 'react'
import axios from 'axios'
import {Link} from "react-router-dom"
import "./read.css"
function Read() {
    let[val,setval]=useState()
    let getdata=()=>{
              axios.get("http://localhost:3000/users").then((res) => {
         // console.log(res.data);
        setval(res.data)
    })
    }
    useEffect(()=>{
    getdata()
        },[])
        let deletedata=(sno)=>{
            // console.log(sno);
            axios.delete("http://localhost:3000/users/"+sno).then((res)=>{
            getdata()
            })
        }
    return (
    <>
   <div className='readdata'>
    <table border="2px" className='tablerow'>
<thead>
    <tr className='myrow'>
        <th>ID</th>
        <th>Name</th>
        <th>City</th>
        <th>Email</th>
        <th>Age</th>
        <th>Action</th>

    </tr>
</thead>
{val?<tbody>
    {val.map((item)=>{
        return(
        <tr className='myrow'>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.city}</td>
            <td>{item.email}</td>
            <td>{item.age}</td>
            <td>
                <Link to="#" className='mylink' onClick={()=>{deletedata(item.id)}}>Delete</Link>
                <Link to={'/update/'+item.id} className='mylink'>Edit</Link>
            </td>
        </tr>)
})}
</tbody>:""}
    </table>
   </div>
   </>
  );
}

export default Read