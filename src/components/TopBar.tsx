import { Facebook, Instagram, Youtube, Search, Moon } from 'lucide-react';

// Using a custom TikTok icon component since lucide-react might not have a perfect one, 
// but we'll use a placeholder or see if one exists. We'll just use text or a generic icon for now if missing.

export default function TopBar() {
  return (
    <div className="bg-[#b91c1c] text-white py-2 px-4 flex justify-between items-center text-sm">
      <div className="hidden md:block">
        Il sito italiano dedicato ai primi 2 film che hanno fatto la storia del Natale!
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <a href="#" className="hover:text-gray-200 transition-colors"><Facebook size={18} /></a>
          <a href="#" className="hover:text-gray-200 transition-colors"><Instagram size={18} /></a>
          <a href="#" className="hover:text-gray-200 transition-colors"><Youtube size={18} /></a>
          {/* TikTok generic icon */}
          <a href="#" className="hover:text-gray-200 transition-colors font-bold text-lg leading-none" style={{ fontFamily: 'serif'}}>d</a>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Cerca nel sito..." 
            className="pl-3 pr-8 py-1 rounded-full text-black focus:outline-none text-sm w-48"
          />
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
        <button className="bg-[#0f172a] p-1.5 rounded-full hover:bg-gray-800 transition-colors">
          <Moon size={16} />
        </button>
      </div>
    </div>
  );
}
