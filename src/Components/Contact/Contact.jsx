import React from 'react'
import './Contact.css'
import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <>
      <div className='contact-section'>
        <div className='contact-text'>
          <h1>Let's Start Something</h1>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li>/</li>
            <li className='lets'>Let's Start Something</li>
          </ul>
        </div>
        <div className='form'>
          <div className='left-form'>
            <h3>leave a reply</h3>
            <input type="text" placeholder='Name' />
            <input type="email" placeholder='Email' />
            <textarea name="message" rows="5" placeholder="Message"></textarea>
            <button>Send Message <i className="fa-solid fa-arrow-right"></i></button>
          </div>
          <div className='right-form'>
            <h4>feel free to contact me anytime</h4>
            <div className='contact-box'>
              <span>Email</span>
              <Link to="">davidmatias333@gmail.com</Link>
            </div>
            <div className='contact-box'>
              <span>Phone</span>
              <Link to="">+(2) 871 382 023</Link>
            </div>
            <div className='contact-box'>
              <span>Address</span>
              <Link to="">victoria street london</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact