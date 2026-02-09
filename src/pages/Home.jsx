import React from 'react'
import Hero from '../components/Hero'
import Destinations from '../components/Destinations'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <div>
      <Hero />
      <Destinations />
      <Testimonials />
      <Contact />
    </div>
  )
}
