import React from 'react'
import "../styles/Navbar.css"
import { Link } from "react-router-dom"
function Navbar() {
  return (
    <div className='d-flex'>
       <div className='main'>
        <h1>Batch code</h1>
        <div className='btn0'>
            <Link className='nav-link' to="/home">Home</Link>
        </div>
        <div className='btn1'>
            <Link to="/docs">Docs</Link>
        </div>

        <div className='btn2'>
            <Link to="/interact">Interact</Link>
        </div>

        <div className='btn3'>
            <Link to="/settings">Setting</Link>
        </div>

        </div>

        <div className='right'>
            <div className='title text-center' style={{border:"3px solid gray",height:"100px",boxShadow:"0px 0px 10px gray"}}>
                <h1>Title</h1>
            </div>
        </div> 
    </div>
  )
}

export default Navbar