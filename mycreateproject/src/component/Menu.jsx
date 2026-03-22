import React from 'react'
import {Link} from "react-router-dom"
import "./menu.css"


function Menu() {
  return (
    <>
    <div className='menu'>
        <Link to="/" className='mylink'>Home</Link>
        <Link to="/read" className='mylink'>Read</Link>
        <Link to="/create" className='mylink'>Create</Link>
        <Link to="/update/6903" className='mylink'>Update</Link>
        <Link to="/search" className='mylink'>Search</Link>
    
    </div>
    </>
  )
}

export default Menu