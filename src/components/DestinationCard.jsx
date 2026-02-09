import React, { useState } from 'react'

const PLACEHOLDER = 'https://via.placeholder.com/800x480?text=No+Image'

export default function DestinationCard({ place = {}, isSelected = false, onViewClick = () => {} }) {
  const [imgSrc, setImgSrc] = useState(place.image || PLACEHOLDER)
  const [isHovered, setIsHovered] = useState(false)

  function handleImgError() {
    setImgSrc(PLACEHOLDER)
  }

  const priceText = typeof place.price === 'number'
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(place.price)
    : place.price || 'Contact us'

  const handleViewClick = () => {
    onViewClick(place)
  }

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 transform ${
        isSelected 
          ? 'ring-4 ring-emerald-500 shadow-2xl scale-105' 
          : isHovered
          ? 'shadow-2xl -translate-y-2 scale-105'
          : 'shadow-lg hover:shadow-xl'
      }`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-56 bg-gray-200 group">
        {place.hideImage ? (
          <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-emerald-400 to-emerald-600 text-white font-bold text-xl">
            Image hidden
          </div>
        ) : (
          <>
            <img 
              src={imgSrc} 
              alt={place.name || 'Destination image'} 
              onError={handleImgError} 
              className={`h-full w-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110 brightness-75' : 'scale-100'}`} 
            />
            {/* Overlay on hover */}
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 transition-opacity duration-300"></div>
            )}
          </>
        )}
        {/* Badge */}
        <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          Popular
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-1">{place.name || 'Unknown Destination'}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">{place.desc || 'Description coming soon.'}</p>
        
        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-2">(4.8)</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-4">
          <div>
            <p className="text-xs text-gray-600">From</p>
            <span className="text-lg font-bold text-emerald-600">{priceText}</span>
          </div>
          <button 
            onClick={handleViewClick}
            className={`text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-110 ${
              isSelected
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-lg'
                : 'bg-emerald-500 hover:bg-emerald-600 shadow-md'
            }`}
          >
            {isSelected ? '✓ Viewing' : 'View'}
          </button>
        </div>
      </div>
    </div>
  )
}
