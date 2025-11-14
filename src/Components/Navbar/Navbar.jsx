import React from 'react'
import './Navbar.css'
import logo from '../../assets/images/Navbar/logo.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={logo} alt="logo" />
      <ul>
        <li><Link to="/" className="active">Home</Link></li>
        <li><Link to="/about" >About</Link></li>
        <li><Link to="/work" >Work</Link></li>
        <li><Link to="/services" >Services</Link></li>
        <li><Link to="/testimonial" >Testimonial</Link></li>
        <li><Link to="/contact" >Contact</Link></li>
      </ul>
      <button>Let's Talk <i className="fa-solid fa-arrow-right"></i></button>
    </div>
  )
}

export default Navbar