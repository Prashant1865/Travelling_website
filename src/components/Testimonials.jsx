import React from 'react'
import testimonials from '../data/testimonials'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  return (
    <section id="testimonials" className="container mx-auto px-4 py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center">What Our Customers Say</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map(t => (
          <TestimonialCard key={t.id} t={t} />
        ))}
      </div>
    </section>
  )
}
