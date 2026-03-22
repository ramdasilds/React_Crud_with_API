import React,{useState} from 'react'
import {useNavigate} from "react-router-dom"
import axios from "axios"
import "./create.css"
function Create() {
let navigate=useNavigate()
let [name,setname]=useState()
let [city,setcity]=useState()
let [email,setemail]=useState()
let [age,setage]=useState()
let createdata=(e)=>{
  e.preventDefault()
  axios.post("http://localhost:3000/users",{
    name,city,email,age
  }).then((res)=>{
    navigate('/read')
  })
}
  return (
    <>
    <div className='createrow'>
      <div className='mydiv'>
      <form name='frm' method="post" onSubmit={createdata}>
        <label>Name</label>
        <input type="text" name="name" placeholder='Enter name' className='a' onChange={(e)=>{setname(e.target.value)}} />
                <label>City</label>
        <input type="text" name="city" placeholder='Enter your city'className='b' onChange={(e)=>{setcity(e.target.value)}} />
                <label>Email</label>
        <input type="email" name="email" placeholder='Enter your email'className='c'  onChange={(e)=>{setemail(e.target.value)}}/>
                <label>Age</label>
        <input type="number" name="age" placeholder='Enter your age'className='d' onChange={(e)=>{setage(e.target.value)}}/>
        <input type="submit" className='e' />
      </form>
      </div>
    </div>
    </>
  )
}

export default Create