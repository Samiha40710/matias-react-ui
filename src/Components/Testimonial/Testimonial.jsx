import React from 'react'
import './Testimonial.css'
import man1 from '../../assets/images/Testimonial/man1.png'
import man2 from '../../assets/images/Testimonial/man2.png'
import man3 from '../../assets/images/Testimonial/man3.png'
import linkedin from '../../assets/images/Testimonial/linkedin.png'
import google from '../../assets/images/Testimonial/google.png'
import slack from '../../assets/images/Testimonial/slack.png'
import amazon from '../../assets/images/Testimonial/amazon.png'

const Testimonial = () => {
  return (
    <>
      <div className='testimonial-section'>
        <div className='testimonial-text'>
          <span><div className='testimonial-line'></div>Testimonial<div className='testimonial-line'></div></span>
          <h2>Happy Words From Happy <br /> Customer</h2>
        </div>
        <div className='testimonial-section1'>
          <div className='img-clmn'>
            <img src={man1} alt="man1" />
            <img src={man2} alt="man2" />
          </div>
          <div className='testimonial-section1-text'>
            <div className='star-icons'>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
            </div>
            <p>There are many variations of passages of Lorem Ipsum available, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be hidden in middle of text. All the Lorem Ipsum generators</p>
             <div className='shawn'><h4>Shawn Beltran</h4></div>
            <span>Business Owner</span>
          </div>
          <img src={man3} alt="man3" />
        </div>
        <h4 className='more'>More than 100+ companies trusted us worldwide</h4>
        <div className='testimonial-img'>
          <img src={linkedin} alt="linkedin" />
          <img src={google} alt="google" />
          <img src={slack} alt="slack" />
          <img src={amazon} alt="amazon" />
          <img src={linkedin} alt="linkedin" />
        </div>
      </div>
    </>
  )
}

export default Testimonial