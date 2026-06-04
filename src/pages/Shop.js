import React from 'react'
import Hero from '../components/Hero'
import shop from '../assetes/shop.png'
import '../css/banner.css'
import Shopcard from '../components/shopcard'

function Shop() {
  return (
    <>
      <Hero image={shop} />
      <Shopcard />

    </>


  )
}

export default Shop