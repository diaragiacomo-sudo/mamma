import { House, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#112240] text-white pt-12 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-gray-700 pb-8 mb-6">
        
        {/* Logo and info */}
        <div className="lg:col-span-1 flex flex-col items-start">
          <div className="flex items-center space-x-2 mb-4">
            <House className="text-white h-8 w-8" fill="currentColor" />
            <div className="flex flex-col">
              <h2 className="text-[#c53030] font-black text-lg leading-none tracking-tight uppercase" style={{ fontFamily: 'Georgia, serif' }}>
                MAMMA,<br/>HO PERSO L'AEREO
              </h2>
              <p className="text-white text-[8px] font-bold tracking-wider mt-1 uppercase">
                I PRIMI 2 FILM, IL NATALE, LA LEGGENDA.
              </p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            Il sito italiano dedicato ai primi due indimenticabili film che hanno reso il Natale ancora più speciale.
          </p>
        </div>

        {/* Link Rapidi */}
        <div className="lg:col-span-1">
          <h3 className="font-bold text-lg mb-4">LINK RAPIDI</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/film" className="hover:text-white transition-colors">I Film</Link>
              <Link to="/cast" className="hover:text-white transition-colors">Cast</Link>
              <Link to="/personaggi" className="hover:text-white transition-colors">Personaggi</Link>
            </div>
            <div className="flex flex-col space-y-2">
              <Link to="/curiosita" className="hover:text-white transition-colors">Curiosità</Link>
              <Link to="/location" className="hover:text-white transition-colors">Location</Link>
              <Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link>
              <Link to="/quiz" className="hover:text-white transition-colors">Quiz</Link>
            </div>
            <div className="flex flex-col space-y-2">
              <Link to="/news" className="hover:text-white transition-colors">News</Link>
              <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
              <Link to="/community" className="hover:text-white transition-colors">Community</Link>
              <Link to="/contatti" className="hover:text-white transition-colors">Contatti</Link>
            </div>
          </div>
        </div>

        {/* Seguici */}
        <div className="lg:col-span-1">
          <h3 className="font-bold text-lg mb-4">SEGUICI</h3>
          <div className="flex flex-col space-y-3 text-sm text-gray-300">
            <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
              <Facebook size={18} className="text-[#1877F2]" /> <span>Facebook</span>
            </a>
            <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
              <Instagram size={18} className="text-[#E4405F]" /> <span>Instagram</span>
            </a>
            <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
              <Youtube size={18} className="text-[#FF0000]" /> <span>YouTube</span>
            </a>
            <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
              <span className="font-bold text-lg leading-none w-[18px] text-center" style={{ fontFamily: 'serif'}}>d</span> <span>TikTok</span>
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-1">
          <h3 className="font-bold text-lg mb-4">ISCRIVITI ALLA NEWSLETTER</h3>
          <p className="text-gray-400 text-sm mb-4">
            Resta aggiornato su tutte le novità, curiosità e iniziative!
          </p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="La tua email..." 
              className="px-3 py-2 w-full text-black rounded-l-md focus:outline-none"
            />
            <button type="submit" className="bg-[#c53030] hover:bg-[#a12323] px-4 py-2 rounded-r-md transition-colors font-semibold">
              Iscriviti
            </button>
          </form>
        </div>

        {/* Partner */}
        <div className="lg:col-span-1 flex flex-col items-start">
          <h3 className="font-bold text-lg mb-4">PARTNER</h3>
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-green-800 rounded-lg flex items-center justify-center overflow-hidden relative">
              {/* Fake partner image */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=200')] bg-cover bg-center opacity-50"></div>
              <div className="relative text-3xl">🎁</div>
            </div>
            <div className="flex flex-col text-sm">
              <span className="text-gray-300">Negozio ufficiale</span>
              <span className="font-bold mb-2">Gadgets e regali<br/>a tema Natale</span>
              <button className="bg-white text-black text-xs px-3 py-1 rounded font-bold hover:bg-gray-200 w-fit transition-colors">
                Scopri di più
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <div>© 2024 Mamma, ho perso l'aereo – I primi 2 film. Tutti i diritti riservati.</div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/cookie" className="hover:text-white transition-colors">Cookie Policy</Link>
          <Link to="/termini" className="hover:text-white transition-colors">Termini e Condizioni</Link>
          <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          <Link to="/credits" className="hover:text-white transition-colors">Credits</Link>
        </div>
      </div>
      
      {/* Scroll to top placeholder */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-[#0f172a] p-3 rounded-full border border-gray-600 hover:bg-gray-800 transition-colors shadow-lg z-50"
      >
        <span className="text-white font-bold block rotate-[-90deg]">→</span>
      </button>
    </footer>
  );
}
