import React from 'react'
import Hero from '../components/Hero'
import contact from '../assetes/contact.png'
import '../css/contact.css'

function Contact() {
  return (
    <>
      <Hero image={contact} />

      <div className="contact" data-aos="fade-up">
        <div className="left">
          <h1>Headquarters</h1>
          <p>The Mina Studio</p>
          <p>8241 Us 41,</p>
          <p>Monteagle,</p>
          <p>TN, 37356</p>
          <h1 className="mt">Collaborations</h1>
          <p>collab@mina.com </p>
          <p>+0 000 000 000</p>
        </div>

        <div className="right">
          <label>Email*</label>
          <input type="email" placeholder="Your email address" />

          <label>Name*</label>
          <input type="text" placeholder="Your name" />

          <label>Message*</label>
          <textarea placeholder="Enter your message"></textarea>

          <button>Submit</button>
        </div>
      </div>
    </>
  )
}

export default Contact