import React from 'react'
import './About.css'
import img from '../assets/App.jpg'
const About = () => {
  return (
    <section className='about'>
            <div className='about-container'>
              <div className='about-text'>
                <h1>About Us</h1>
                <p>
                  Welcome to our website!we are passionate about building beautiful and functional web applications.Our goal is to provide the best user experience with modern technologies.
                </p>
                <p>
                  we specialize in React davelopment,UI design,and creating responsive websites that work on all devices.
                </p>
                <button className='about-btn'>Learn More</button>
              </div>
              <div className='about-image'>
                <img
                src={img}
                alt='about'/>
              </div>
            </div>
    </section>
  )
}

export default About