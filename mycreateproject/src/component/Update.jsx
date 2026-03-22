import React,{useState,useEffect} from 'react'
import "./create.css"
import {useParams,useNavigate} from 'react-router-dom'
import axios from 'axios'
function Update() {
  let navigate=useNavigate()
  let[name,setname]=useState()
  let[city,setcity]=useState()
  let[email,setemail]=useState()
  let[age,setage]=useState()

  let{id}=useParams()
  // console.log(id);
  useEffect(()=>{
axios.get("http://localhost:3000/users/"+id).then((res)=>{
  // console.log(res.data);
  setname(res.data.name)
  setcity(res.data.city)
  setemail(res.data.email)
  setage(res.data.age)

})
  },[id])
  let Updatedata=(e)=>{
    e.preventDefault()
    axios.put("http://localhost:3000/users/"+id,{name,city,email,age}).then((res)=>{
      navigate('/read')
    })
  }
  return (
      <>
    <div className='createrow'>
      <div className='mydiv'>
      <form name='frm' method="post" onSubmit={Updatedata}>
        <label>Name</label>
        <input type="text" name="name" placeholder='Enter name' className='a' value={name}  onChange={(e)=>{setname(e.target.value)}}  />
                <label>City</label>
        <input type="text" name="city" placeholder='Enter your city'className='b' value={city} onChange={(e)=>{setcity(e.target.value)}} />
                <label>Email</label>
        <input type="email" name="email" placeholder='Enter your email'className='c'value={email}  onChange={(e)=>{setemail(e.target.value)}} />
                <label>Age</label>
        <input type="number" name="age" placeholder='Enter your age'className='d' value={age} onChange={(e)=>{setage(e.target.value)}} />
        <input type="submit" value="update" className='e' />
      </form>
      </div>
    </div>
    </>
  )
}

export default Update