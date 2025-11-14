import React from 'react'
import './Services.css'
import rightarrowup from '../../assets/images/Service/right-arrow-up.png'

const Services = () => {
    return (
        <>
            <div className='service-section'>
                <div className='service-text'>
                    <span><div className='service-line'></div>Services That i Provide<div className='service-line'></div></span>
                    <h2>My special service for your business <br /> development</h2>
                </div>
                <div className='service-table'>
                    <div className='line-2'></div>
                    <div className='table-row'>
                        <div className='table-text'>
                            <span>01</span>
                            <div className='table-subtext'>
                                <h5>Designer</h5>
                                <h2>Illustration Design</h2>
                            </div>
                        </div>
                        <div className='table-img'>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                            <img src={rightarrowup} alt="rightarrowup" />
                        </div>
                    </div>
                    <div className='line-2'></div>
                    <div className='table-row'>
                        <div className='table-text'>
                            <span>02</span>
                            <div className='table-subtext'>
                                <h5>Branding</h5>
                                <h2>Business Branding</h2>
                            </div>
                        </div>
                        <div className='table-img'>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                            <img src={rightarrowup} alt="rightarrowup" />
                        </div>
                    </div>
                    <div className='line-2'></div>
                    <div className='table-row'>
                        <div className='table-text'>
                            <span>03</span>
                            <div className='table-subtext'>
                                <h5>UI/UX Design</h5>
                                <h2>Web UI/UX Design</h2>
                            </div>
                        </div>
                        <div className='table-img'>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                            <img src={rightarrowup} alt="rightarrowup" />
                        </div>
                    </div>
                    <div className='line-2'></div>
                    <div className='table-row'>
                        <div className='table-text'>
                            <span>04</span>
                            <div className='table-subtext'>
                                <h5>Web Design</h5>
                                <h2>Application Design</h2>
                            </div>
                        </div>
                        <div className='table-img'>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                            <img src={rightarrowup} alt="rightarrowup" />
                        </div>
                    </div>
                    <div className='line-2'></div>
                    <div className='table-row'>
                        <div className='table-text'>
                            <span>05</span>
                            <div className='table-subtext'>
                                <h5>SEO Analytics</h5>
                                <h2>Digital Marketing</h2>
                            </div>
                        </div>
                        <div className='table-img'>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit</p>
                            <img src={rightarrowup} alt="rightarrowup" />
                        </div>
                    </div>
                    <div className='line-2'></div>
                </div>
            </div>
            <div className='service-section1'>
                <div className='service-text'>
                    <span><div className='service-line'></div>Working Process<div className='service-line'></div></span>
                    <h2>Your dream website in just <br /> few steps</h2>
                </div>
                <div className='box-row'>
                    <div className='box1'>
                        <h2>Concept</h2>
                        <p>Nemo enim ipsam voluptatem voluptas sit aspernatur aut odit aut fugit,</p>
                        <ul>
                            <li>Reviewing any existing branding</li>
                            <li>Target audience and competitors research</li>
                            <li>Developing a strategy</li>
                        </ul>
                    </div>
                    <div className='box1'>
                        <h2>Design</h2>
                        <p>Nemo enim ipsam voluptatem voluptas sit aspernatur aut odit aut fugit,</p>
                        <ul>
                            <li>Developing wireframes and mockup</li>
                            <li>Choosing typography, color palettes,</li>
                            <li>Refining the design</li>
                        </ul>
                    </div>
                    <div className='box1'>
                        <h2>Webflow</h2>
                        <p>Nemo enim ipsam voluptatem voluptas sit aspernatur aut odit aut fugit,</p>
                        <ul>
                            <li>Testing the website thoroughly launch</li>
                            <li>Choosing typography, color palettes,</li>
                            <li>Refining the design</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Services