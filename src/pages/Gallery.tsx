import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const categories = ["Tutte", "Scene Iconiche", "Location", "Dietro le Quinte"];

const images = [
  { url: "https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=800&q=80", category: "Scene Iconiche", caption: "Kevin prepara le difese" },
  { url: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80", category: "Location", caption: "New York City" },
  { url: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80", category: "Scene Iconiche", caption: "Il Natale della famiglia McCallister" },
  { url: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=800&q=80", category: "Location", caption: "La facciata del Plaza Hotel" },
  { url: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=800&q=80", category: "Dietro le Quinte", caption: "Preparazione degli effetti speciali" },
  { url: "https://images.unsplash.com/photo-1511216113906-8f56bbce53a5?w=800&q=80", category: "Scene Iconiche", caption: "Strumenti di difesa" },
];

export default function Gallery() {
  const [activeCat, setActiveCat] = useState("Tutte");

  const filteredImages = activeCat === "Tutte" ? images : images.filter(img => img.category === activeCat);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Gallery
      </h1>
      
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeCat === cat ? 'bg-[#112240] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredImages.map((img, idx) => (
          <div key={idx} className="group relative rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow aspect-square cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url('${img.url}')` }}></div>
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end">
              <div className="p-4 w-full text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-bold text-sm mb-1">{img.caption}</p>
                <div className="flex items-center space-x-1 text-xs text-gray-300">
                  <ImageIcon size={12} />
                  <span>{img.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
