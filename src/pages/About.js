import React from 'react'
import Hero from '../components/Hero'
import about from '../assetes/about.png'

function About() {
  return (
    <>
      <Hero image={about} />
      <p className='sustain-para' data-aos="fade-up">Mina is a brand born out of love for ceramics, vivid colours and passion for life.</p>
      <div className='container' data-aos="fade-up">
        <div><img  src='https://assets.zyrosite.com/cdn-cgi/image/format=auto,fit=crop/minattnvs/pexels-cottonbro-YKb0eZ64DRiPyZoD.jpg' alt='Sustainability illustration' /></div>
        <div data-aos="fade-up"> <h1>Alex & Laura</h1>
          <p >Two creative minds that came together at art school, Alex and Laura founded Mina with a shared passion for design and sustainability. For them, success is more than just about having a bestselling product. Every piece in our store has been created with love by Alex and Laura. They take inspiration from the world around them when it comes to shapes, colors, and the clay that they work with. Join us on our mission to fill every home with beautiful, sustainable décor.</p></div>
        <div data-aos="fade-up"> <h1>Sustainability</h1>
          <p>Our thoughts about the planet impact everything we do, from the clay we use to the packaging we provide. Find out how we stay responsible.</p></div>
        <div><img src='https://assets.zyrosite.com/cdn-cgi/image/format=auto,fit=crop/minattnvs/Rectangle-YrDPEe422ktklvXj.png' alt='Sustainability illustration' /></div>
      </div>
      
    </>
  )
}

export default About