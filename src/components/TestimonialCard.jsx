import React from 'react'

export default function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex items-center space-x-3">
        <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
        <div>
          <div className="font-semibold">{t.name}</div>
          <div className="text-sm text-amber-500">{'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}</div>
        </div>
      </div>
      <p className="text-gray-700 mt-3">{t.feedback}</p>
    </div>
  )
}
