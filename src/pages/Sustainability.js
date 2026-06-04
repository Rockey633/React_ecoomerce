import React from 'react'
import Hero from '../components/Hero'
import sustainability from '../assetes/stnability.png'
import '../css/Sustainability.css'

function Sustainability() {
  return (
    <>
      <Hero image={sustainability} />

      <p className='sustain-para'>We care about our planet. For this reason, Mina aims to be operating sustainably and ethically at every level.</p>
      <div className='container'data-aos="fade-up">
        <div><img src='https://assets.zyrosite.com/cdn-cgi/image/format=auto,fit=crop/minattnvs/ll-A1aynE83WJc9WylX.png' alt='Sustainability illustration' /></div>
        <div> <h1>Working Ethos</h1>
          <p>For Alex and Laura, planning ahead is a central component of sustainable design. Work begins with sketches of ideas before any clay is modeled. Fully conceptualizing and refining each design beforehand helps us to reduce material waste. We strive to work collaboratively at every stage. Our team efforts minimize energy usage in the studio.</p></div>
        <div> <h1>Materials</h1>
          <p>Surrounded by beautiful landscapes, it is only right that our studio is stocked with only the finest local materials that haven't had to travel far to get to us. Our clay is as locally sourced as possible for every product. We ensure that the paint we use on our products is low-VOC and never washed into local waterways during production.</p></div>
        <div><img src='https://assets.zyrosite.com/cdn-cgi/image/format=auto,fit=crop/minattnvs/pp-AoP0LMM1VPTawJL6.png' alt='Sustainability illustration' /></div>
      </div>
    </>
  )
}

export default Sustainability