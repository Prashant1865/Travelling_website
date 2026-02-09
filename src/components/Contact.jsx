import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', query: '', time: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const errs = {}
    if (!form.name) errs.name = 'Name is required'
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required'
    if (!form.phone) errs.phone = 'Phone required'
    if (!form.query) errs.query = 'Please describe your query'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', phone: '', query: '', time: '' })
      setTimeout(() => setSent(false), 3000)
    }
  }

  return (
    <section id="contact" className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center">Have a Problem or Question?</h2>
      <div className="mt-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2" />
              {errors.name && <div className="text-sm text-red-500 mt-1">{errors.name}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input name="email" value={form.email} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2" />
              {errors.email && <div className="text-sm text-red-500 mt-1">{errors.email}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium">Phone Number</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2" />
              {errors.phone && <div className="text-sm text-red-500 mt-1">{errors.phone}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium">Preferred Travel Time</label>
              <input name="time" value={form.time} onChange={handleChange} placeholder="e.g., June 2026" className="mt-1 w-full border rounded px-3 py-2" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium">Query / Problem</label>
            <textarea name="query" value={form.query} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2 h-28" />
            {errors.query && <div className="text-sm text-red-500 mt-1">{errors.query}</div>}
          </div>
          <div className="mt-4 text-right">
            <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded">Submit</button>
          </div>
          {sent && <div className="mt-3 text-green-600">Message sent (dummy)</div>}
        </form>
      </div>
    </section>
  )
}
