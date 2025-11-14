import React from 'react'
import './Work.css'
import { Link } from 'react-router-dom'
import motiondesign from '../../assets/images/Work/motion-design.png'
import rightarrowup from '../../assets/images/Work/right-arrow-up.png'
import brandingmokeup from '../../assets/images/Work/branding-mokeup.png'
import mobileapplication from '../../assets/images/Work/mobile-application.png'
import creative from '../../assets/images/Work/creative.png'
import graphicdesign from '../../assets/images/Work/graphic-design.png'
import mokeupdesign from '../../assets/images/Work/mokeup-design.png'
import projectneed from '../../assets/images/Work/project-need.png'

const Work = () => {
    return (
        <>
            <div className='work-section'>
                <div className='work-text'>
                    <span><div className='work-line'></div>Complete Project<div className='work-line'></div></span>
                    <h2>Look at my portfolio and give me <br />your feedback</h2>
                </div>
                <div className='work-images'>
                    <div className='work-img-clmn'>
                        <div className='img-1'>
                            <img src={motiondesign} alt="motiondesign" />
                            <div className='img-1-text'><span>product design</span></div>
                            <div className='motion-text'>
                                <h3>Brand Identity & Motion Design</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                        <div className='img-1'>
                            <img src={brandingmokeup} alt="brandingmokeup" />
                            <div className='img-1-text'><span>product design</span></div>
                            <div className='motion-text'>
                                <h3>Design & Branding Mokeup</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                        <div className='img-1'>
                            <img src={mobileapplication} alt="mobileapplication" />
                            <div className='img-1-text'><span>ui/ux design</span></div>
                            <div className='motion-text'>
                                <h3>Mobile Application Development</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                    </div>
                    <div className='work-img-clmn'>
                        <div className='img-1'>
                            <img src={creative} alt="creative" />
                            <div className='img-1-text'><span>creative</span></div>
                            <div className='motion-text'>
                                <h3>Paper & Book Covers Design</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                        <div className='img-1'>
                            <img src={graphicdesign} alt="graphicdesign" />
                            <div className='img-1-text'><span>design & branding</span></div>
                            <div className='motion-text'>
                                <h3>Creative Graphics Design</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                        <div className='img-1'>
                            <img src={mokeupdesign} alt="mokeupdesign" />
                            <div className='img-1-text'><span>mockup design</span></div>
                            <div className='motion-text'>
                                <h3>Brand Identity & Motion Design</h3>
                                <img src={rightarrowup} alt="rightarrowup" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='need-project'>
                    <div className='need-project-text'>
                        <span><div className='work-line'></div>Need a Project?</span>
                        <h2>Let's work together. fixed a meeting</h2>
                        <div className='line-1'></div>
                        <div className='work-icons'>
                            <i className="fa-solid fa-envelope"></i>
                            <div className='work-icon-text'>
                                <span>Email</span>
                                <Link to="/">Davidmatias333@Gmail.Com</Link>
                            </div>
                        </div>
                        <div className='line-1'></div>
                        <div className='work-icons'>
                             <i className="fa-solid fa-location-dot"></i>
                             <div className='work-icon-text'>
                                <span>Location</span>
                                <Link to="/">Victoria Street London, England</Link>
                             </div>
                        </div>
                        <div className='line-1'></div>
                    </div>
                    <div className='need-project-img'>
                        <img src={projectneed} alt="projectneed" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Work