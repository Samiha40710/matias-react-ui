import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
import dial from '../../assets/images/Home/dial.png'
import scrolldown from '../../assets/images/Home/scroll-down.png'
import rightarrowup from '../../assets/images/Home/right-arrow-up.png'
import bnarrow from '../../assets/images/Home/bn-arrow.png'
import bannerman from '../../assets/images/Home/banner-man.png'
import About from '../About/About'
import Work from '../Work/Work'
import Services from '../Services/Services'
import Testimonial from '../Testimonial/Testimonial'
import Contact from '../Contact/Contact'

const Home = () => {
    return (
        <>
            <div className="banner">
                <div className="column">
                    <img src={dial} alt="dial" />
                    <div className="contact-info">
                        <span>(+02)-574-328-301</span>
                        <span className="scroll-down">scroll down</span>
                    </div>
                    <img src={scrolldown} alt="scroll-down" />
                </div>

                <div className="banner-text">
                    <span>
                        currently available for freelance <br /> worldwide
                        <img src={rightarrowup} alt="right-arrow-up" />
                        <div className="home-line"></div>
                    </span>
                    <h1>Creative Visual <br /> Designer</h1>
                    <div className="row">
                        <img src={bnarrow} alt="bn-arrow" />
                        <Link to="https://www.youtube.com/watch?v=iGKnBQpavrM" target="_blank" className="round-button">
                            <i className="fa fa-play fa-2x"></i>
                        </Link>
                        <span>work <br /> process</span>
                    </div>
                </div>
                <img src={bannerman} alt="banner-man" />
            </div>
            <About />
            <Work/>
            <Services/>
            <Testimonial/>
            <Contact />
        </>
    )
}

export default Home