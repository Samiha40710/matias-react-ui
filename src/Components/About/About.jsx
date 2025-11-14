import React from 'react'
import './About.css'
import { Link } from 'react-router-dom'
import business from '../../assets/images/About/Business.png'
import mobile from '../../assets/images/About/Mobile.png'
import website from '../../assets/images/About/Website.png'
import starsection from '../../assets/images/About/section-star.png'
import personalinfo from '../../assets/images/About/personal-info.png'
import team from '../../assets/images/About/team.png'
import satisfied from '../../assets/images/About/satisfied.png'
import worldwide from '../../assets/images/About/worldwide.png'

const About = () => {
    return (
        <div className='about-section'>
            <div className='row-images-1'>
                <img src={business} alt="business" />
                <img src={mobile} alt="mobile" />
                <img src={website} alt="website" />
            </div>
            <div className='about-section-1'>
                <div className='text-section'>
                    <img src={starsection} alt="starsection" />
                    <p>I'm David Matias, I'm a Brand & Webflow Designer, Currently residing in the lush Victoria Street London, Matias operates globally and is ready to take on any design challenge.</p>
                    <div className='about-buttons'>
                        <button className='about-me'>about me</button>
                        <button className='experience'>experience</button>
                        <button className='education'>education</button>
                        <button className='skills'>skills</button>
                    </div>
                </div>
                <div className='personal-info'>
                    <div className='personal-info-img'>
                        <img src={personalinfo} alt="personalinfo" />
                    </div>
                    <div className='personal-info-text'>
                        <h2>Personal Info</h2>
                        <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit consectetur, aliquam quaerats voluptatem. Ut enim ad minima veniam, exercitationem laboriosam, nisi ut aliquid ex ea autem velit esse quam nihil</p>
                        <div className='personal-boxes'>
                            <div className='personal-box-row1'>
                                <div className='box'>
                                    <span>Email</span>
                                    <Link to="/">Matias999@Gmail.Com</Link>
                                </div>
                                <div className='box'>
                                    <span>Address</span>
                                    <Link to="">Victoria Street London,</Link>
                                </div>
                            </div>
                            <div className='personal-box-row1'>
                                <div className='box'>
                                    <span>Phone</span>
                                    <Link to="/">+(2) 871 382 023</Link>
                                </div>
                                <div className='box'>
                                    <span>Follow</span>
                                    <ul>
                                        <li><Link to="/"><i className="fa-brands fa-facebook"></i></Link></li>
                                        <li><Link to="/"><i className="fa-brands fa-twitter"></i></Link></li>
                                        <li><Link to="/"><i className="fa-brands fa-instagram"></i></Link></li>
                                        <li><Link to="/"><i className="fa-solid fa-globe"></i></Link></li>
                                        <li><Link to="/"><i className="fa-brands fa-linkedin"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='row-images-2'>
                <img src={team} alt="team" />
                <img src={satisfied} alt="satisfied" />
                <img src={worldwide} alt="worldwide" />
            </div>
            <div className='about-section-2'>
                <div className='text'>
                    <span>Our Awards</span>
                    <Link to="/">View My Work <i className="fa-solid fa-arrow-right"></i></Link>
                </div>
                <div className='line'></div>
                <div className='text-1'>
                    <span>Site Of The Day</span>
                    <span>Css & Animation</span>
                    <span>2018</span>
                </div>
                <div className='line'></div>
                <div className='text-1'>
                    <span>Best Business Model</span>
                    <span>New Strategy</span>
                    <span>2019</span>
                </div>
                <div className='line'></div>
                <div className='text-1'>
                    <span>Motion Graphic</span>
                    <span>3D & Visual Effect</span>
                    <span>2020</span>
                </div>
                <div className='line'></div>
                <div className='text-1'>
                    <span>Video Design</span>
                    <span>Css & Animation</span>
                    <span>2022</span>
                </div>
                <div className='line'></div>
            </div>
        </div>
    )
}

export default About