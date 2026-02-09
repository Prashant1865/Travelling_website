import React, { useState } from 'react'
import DestinationCard from './DestinationCard'
import destinations from '../data/destinations'

export default function Destinations() {
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleViewClick = (place) => {
    setSelectedPlace(place)
    setCurrentImageIndex(0)
  }

  const handleNextImage = () => {
    if (selectedPlace && selectedPlace.gallery) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedPlace.gallery.length)
    }
  }

  const handlePrevImage = () => {
    if (selectedPlace && selectedPlace.gallery) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedPlace.gallery.length) % selectedPlace.gallery.length)
    }
  }

  const handleClose = () => {
    setSelectedPlace(null)
    setCurrentImageIndex(0)
  }

  return (
    <section id="destinations" className="bg-gradient-to-b from-white to-emerald-50 py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">Popular Destinations</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-emerald-600 mx-auto mb-4 rounded"></div>
          <p className="text-lg text-gray-600">Handpicked trips for every traveler</p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((d, index) => (
            <div key={d.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <DestinationCard 
                place={d}
                isSelected={selectedPlace?.id === d.id}
                onViewClick={handleViewClick}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Location Detail Modal with Animation */}
      {selectedPlace && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-popup">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-6 flex justify-between items-center shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold">{selectedPlace.name}</h2>
              <button 
                onClick={handleClose}
                className="text-3xl font-bold hover:text-emerald-200 transition transform hover:scale-110"
              >
                ✕
              </button>
            </div>

            {/* Image Gallery */}
            <div className="relative bg-gray-300 h-96 flex items-center justify-center overflow-hidden group">
              <img 
                src={selectedPlace.gallery?.[currentImageIndex] || selectedPlace.image} 
                alt={`${selectedPlace.name} - ${currentImageIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {selectedPlace.gallery && selectedPlace.gallery.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 rounded-full p-3 transition-all transform hover:scale-110 hover:shadow-lg"
                  >
                    ❮
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 rounded-full p-3 transition-all transform hover:scale-110 hover:shadow-lg"
                  >
                    ❯
                  </button>
                  
                  {/* Image indicator */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {currentImageIndex + 1} / {selectedPlace.gallery.length}
                  </div>
                </>
              )}
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-emerald-600 mb-4">About this destination</h3>
              <p className="text-gray-700 leading-relaxed mb-6 text-justify">
                {selectedPlace.fullDesc || selectedPlace.desc}
              </p>

              <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-200 pt-6 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Starting from</p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {typeof selectedPlace.price === 'number'
                      ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(selectedPlace.price)
                      : selectedPlace.price || 'Contact us'}
                  </p>
                </div>
                <button 
                  onClick={handleClose}
                  className="w-full md:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg"
                >
                  Book Now
                </button>
              </div>

              {/* Gallery thumbnails */}
              {selectedPlace.gallery && selectedPlace.gallery.length > 1 && (
                <div className="mt-8">
                  <p className="text-sm font-semibold text-gray-700 mb-4">Gallery</p>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {selectedPlace.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`flex-shrink-0 h-20 w-20 rounded-lg border-3 transition-all transform hover:scale-110 ${
                          idx === currentImageIndex
                            ? 'border-emerald-500 ring-2 ring-emerald-300 scale-110'
                            : 'border-gray-300 hover:border-emerald-400'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover rounded"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modal-popup {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-modal-popup {
          animation: modal-popup 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}
