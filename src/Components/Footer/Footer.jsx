import React from 'react'
import './Footer.css'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <div className='footer-section'>
                <span>get in touch</span>
                <div className='footer-text'>
                    <div className='footer-text-left'>
                        <p>Hello, I'm David Matias, Website & User Interface Designer based in London.</p>
                        <Link to="">Davidmatias333@Gmail.Com</Link>
                    </div>
                    <div className='footer-text-right'>
                        <div className='link-row'>
                            <div className='link-row-box'>
                                <Link to="">Facebook <i className="fa-solid fa-arrow-right"></i></Link>
                            </div>
                            <div className='link-row-box'>
                                <Link to="">Instagram <i className="fa-solid fa-arrow-right"></i></Link>
                            </div>
                        </div>
                        <div className='link-row'>
                            <div className='link-row-box'>
                                <Link to="">Dribble <i className="fa-solid fa-arrow-right"></i></Link>
                            </div>
                            <div className='link-row-box'>
                                <Link to="">Webflow <i className="fa-solid fa-arrow-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='footer-bottom'>
                <p>Copyright © 2023 <Link to="">Matias.</Link> All rights reserved.</p>
                <ul>
                    <li><Link to="">Terms & Condition</Link></li>
                    <li><Link to="">Privacy Policy</Link></li>
                </ul>
                <div></div>
            </div>
        </>
    )
}

export default Footer