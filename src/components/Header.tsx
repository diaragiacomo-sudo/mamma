import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Home, Film, Users, User, Lightbulb, MapPin, Music, Image as ImageIcon, HelpCircle, Clock, Newspaper, Edit3, MessageCircle, Mail, House } from 'lucide-react';

const navItems = [
  { name: 'HOME', path: '/', icon: Home },
  { name: 'I FILM', path: '/film', icon: Film },
  { name: 'CAST', path: '/cast', icon: Users },
  { name: 'PERSONAGGI', path: '/personaggi', icon: User },
  { name: 'CURIOSITÀ', path: '/curiosita', icon: Lightbulb },
  { name: 'LOCATION', path: '/location', icon: MapPin },
  { name: 'COLONNA SONORA', path: '/colonna-sonora', icon: Music },
  { name: 'GALLERY', path: '/gallery', icon: ImageIcon },
  { name: 'QUIZ', path: '/quiz', icon: HelpCircle },
  { name: 'TIMELINE', path: '/timeline', icon: Clock },
  { name: 'NEWS', path: '/news', icon: Newspaper },
  { name: 'BLOG', path: '/blog', icon: Edit3 },
  { name: 'COMMUNITY', path: '/community', icon: MessageCircle },
  { name: 'CONTATTI', path: '/contatti', icon: Mail },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 shrink-0">
          <House className="text-[#0f172a] h-10 w-10" fill="currentColor" />
          <div className="flex flex-col">
            <h1 className="text-[#c53030] font-black text-2xl leading-none tracking-tight uppercase" style={{ fontFamily: 'Georgia, serif' }}>
              MAMMA,<br/>HO PERSO L'AEREO
            </h1>
            <p className="text-[#0f172a] text-[10px] font-bold tracking-wider mt-1 uppercase">
              I PRIMI 2 FILM, IL NATALE, LA LEGGENDA.
            </p>
          </div>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-end h-full">
          <ul className="flex space-x-1 lg:space-x-3 text-xs font-bold text-[#0f172a]">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={cn(
                      "flex flex-col items-center justify-center space-y-1.5 px-2 py-2 border-b-2 transition-colors",
                      isActive 
                        ? "border-[#c53030] text-[#c53030]" 
                        : "border-transparent hover:text-[#c53030]"
                    )}
                  >
                    <Icon size={20} className={cn("stroke-[1.5]", isActive ? "text-[#c53030]" : "text-gray-600")} />
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
