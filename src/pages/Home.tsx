import { Link } from 'react-router-dom';
import { Film, Lightbulb, Star, HelpCircle, Bell, Users } from 'lucide-react';
import Countdown from '../components/Countdown';

export default function Home() {
  return (
    <div className="flex flex-col space-y-8 pb-12">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0a192f] text-white">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=2000&auto=format&fit=crop')" }}
        ></div>
        {/* Fake snow overlay */}
        <div className="absolute inset-0 z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-20">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Hero Text */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0 lg:w-2/3">
              <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight drop-shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
                MAMMA,<br />
                HO PERSO L'AEREO
              </h1>
              
              <div className="bg-[#c53030] text-white px-6 py-2 shadow-lg mb-6 transform -skew-x-6">
                <h2 className="text-xl md:text-2xl font-bold tracking-wider transform skew-x-6">
                  I PRIMI 2 FILM, UN'AVVENTURA INDIMENTICABILE
                </h2>
              </div>
              
              <p className="text-xl md:text-2xl font-bold tracking-widest text-[#a3e635] drop-shadow-md">
                DUE FILM. DUE AVVENTURE. UN SOLO NATALE INDIMENTICABILE.
              </p>
            </div>

            {/* Countdown Box */}
            <div className="lg:w-1/3 flex justify-center lg:justify-end">
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* I PRIMI 2 FILM Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#112240] flex flex-col">
            <div className="flex items-center space-x-2 text-[#112240] font-bold text-lg mb-6">
              <Film size={20} />
              <span>I PRIMI 2 FILM</span>
            </div>
            
            <div className="space-y-6 flex-grow">
              <div className="flex flex-col space-y-3">
                <div className="w-full h-32 rounded-lg overflow-hidden shrink-0 shadow-sm relative">
                   <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=400&q=80')] bg-cover bg-center"></div>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold text-sm leading-tight text-[#112240]">MAMMA, HO PERSO L'AEREO</h3>
                  <span className="text-[#c53030] font-black text-sm my-1">1990</span>
                  <Link to="/film/1" className="bg-[#475E54] hover:bg-[#34463e] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors w-max mt-1">
                    Scopri di più
                  </Link>
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <div className="w-full h-32 rounded-lg overflow-hidden shrink-0 shadow-sm relative">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80')] bg-cover bg-center"></div>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold text-sm leading-tight text-[#112240]">MAMMA, HO PERSO L'AEREO 2<br/>MI SONO SMARRITO A NEW YORK</h3>
                  <span className="text-[#c53030] font-black text-sm my-1">1992</span>
                  <Link to="/film/2" className="bg-[#475E54] hover:bg-[#34463e] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors w-max mt-1">
                    Scopri di più
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* CURIOSITÀ DEL GIORNO */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#c53030] flex flex-col items-center text-center">
            <div className="flex items-center space-x-2 text-[#c53030] font-bold text-lg mb-6 w-full justify-start">
              <Lightbulb size={20} />
              <span>CURIOSITÀ DEL GIORNO</span>
            </div>
            
            <p className="text-[#0f172a] font-bold text-lg mb-6 flex-grow">
              Per il ruolo di Kevin hanno fatto un provino più di 100 bambini!
            </p>
            
            <div className="w-32 h-32 mb-6 relative">
              <span className="text-7xl">🎄</span>
            </div>

            <Link to="/curiosita" className="bg-[#991b1b] hover:bg-red-900 text-white text-sm font-bold py-2 px-6 rounded-full transition-colors w-full">
              Altre curiosità
            </Link>
          </div>

          {/* PERSONAGGIO IN EVIDENZA */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#ca8a04] flex flex-col items-center text-center">
            <div className="flex items-center space-x-2 text-[#ca8a04] font-bold text-lg mb-6 w-full justify-start">
              <Star size={20} />
              <span>PERSONAGGIO IN EVIDENZA</span>
            </div>
            
            <div className="w-32 h-32 rounded-full border-4 border-yellow-100 overflow-hidden mb-4 bg-yellow-50 flex items-center justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Macaulay_Culkin_1991_B.jpg/500px-Macaulay_Culkin_1991_B.jpg" alt="Kevin McCallister" className="w-full h-full object-cover" />
            </div>
            
            <h3 className="text-xl font-bold text-[#0f172a] mb-2">Kevin McCallister</h3>
            
            <p className="text-gray-600 text-sm mb-6 flex-grow">
              Un ragazzino sveglio, coraggioso e pieno di creatività.
            </p>

            <Link to="/personaggi" className="bg-[#475E54] hover:bg-[#34463e] text-white text-sm font-bold py-2 px-6 rounded-full transition-colors w-full">
              Scopri il personaggio
            </Link>
          </div>

          {/* QUIZ RAPIDO */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#15803d] flex flex-col">
             <div className="flex items-center space-x-2 text-[#15803d] font-bold text-lg mb-4">
              <HelpCircle size={20} />
              <span>QUIZ RAPIDO</span>
            </div>

            <p className="text-[#0f172a] font-bold text-center mb-6">
              Dove si nasconde Kevin quando i ladri entrano in casa?
            </p>

            <div className="space-y-3 mb-6 flex-grow">
              <button className="w-full text-left px-4 py-2 rounded border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                In soffitta
              </button>
              <button className="w-full text-left px-4 py-2 rounded border border-green-500 bg-green-50 transition-colors text-sm font-semibold">
                Sotto il letto
              </button>
              <button className="w-full text-left px-4 py-2 rounded border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                Nell'armadio
              </button>
              <button className="w-full text-left px-4 py-2 rounded border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                In cantina
              </button>
            </div>

            <button className="bg-[#991b1b] hover:bg-red-900 text-white text-sm font-bold py-2 px-6 rounded-full transition-colors self-center">
              Prossima domanda
            </button>
          </div>
          
        </div>
      </section>

      {/* Ultime Notizie and Articoli Più Letti Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          
          {/* ARTICOLI PIÙ LETTI (Spans 3 cols) */}
          <div className="xl:col-span-3">
             <div className="flex items-center space-x-2 text-[#c53030] font-bold text-lg mb-6 uppercase">
              <Star size={20} className="text-yellow-500" fill="currentColor" />
              <span>ARTICOLI PIÙ LETTI</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { title: "10 cose che non sapevi sul primo film", img: "https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=400&q=80" },
                { title: "Il Plaza Hotel: 7 curiosità sulle riprese", img: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=400&q=80" },
                { title: "I ladri più pasticcioni del cinema!", img: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&q=80" },
                { title: "Gli oggetti iconici della saga", img: "https://images.unsplash.com/photo-1511216113906-8f56bbce53a5?w=400&q=80" },
                { title: "Kevin McCallister: un eroe senza tempo", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80" }
              ].map((article, i) => (
                <Link to={`/articolo/${i}`} key={i} className="group">
                  <div className="rounded-lg overflow-hidden shadow-sm mb-2 relative aspect-video">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105" style={{ backgroundImage: `url('${article.img}')` }}></div>
                  </div>
                  <h4 className="text-xs font-bold text-center text-[#0f172a] group-hover:text-[#c53030] transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

          {/* ULTIME NOTIZIE (Spans 1 col) */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#c53030]">
             <div className="flex items-center space-x-2 text-[#c53030] font-bold text-lg mb-6">
              <Bell size={20} />
              <span>ULTIME NOTIZIE</span>
            </div>

            <div className="space-y-4 mb-6">
              {[
                { title: "30° Anniversario del primo film: ecco le iniziative speciali!", date: "16 Nov 2020", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=100&q=80" },
                { title: "Curiosità: 12 errori che forse non hai mai notato!", date: "10 Nov 2020", img: "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=100&q=80" },
                { title: "Edizione 4K in arrivo per entrambi i film!", date: "05 Nov 2020", img: "https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=100&q=80" }
              ].map((news, i) => (
                <div key={i} className="flex space-x-3 items-center group cursor-pointer border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="w-20 h-14 rounded overflow-hidden shrink-0">
                    <div className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110" style={{ backgroundImage: `url('${news.img}')` }}></div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0f172a] group-hover:text-[#c53030] transition-colors leading-tight mb-1">
                      {news.title}
                    </h4>
                    <span className="text-[10px] text-gray-500">{news.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/news" className="bg-[#475E54] hover:bg-[#34463e] text-white text-sm font-bold py-2 px-4 rounded-full transition-colors w-full block text-center">
              Tutte le news
            </Link>
          </div>

        </div>
      </section>

      {/* Call to Action - Community */}
      <section className="container mx-auto px-4 mt-4">
         <div className="bg-red-50 rounded-xl shadow-sm p-8 border border-red-100 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:w-2/3">
              <div className="flex items-center space-x-2 text-[#c53030] font-black text-2xl mb-2">
                <Users size={28} />
                <span>ENTRA NELLA COMMUNITY!</span>
              </div>
              <p className="text-[#0f172a] text-lg">
                Unisciti a migliaia di fan, partecipa ai quiz, condividi le tue opinioni e molto altro!
              </p>
              <Link to="/community" className="inline-block mt-4 bg-[#475E54] hover:bg-[#34463e] text-white text-lg font-bold py-3 px-8 rounded-full transition-colors shadow-md">
                Registrati ora!
              </Link>
            </div>
            <div className="md:w-1/3 flex justify-center md:justify-end">
              <span className="text-8xl">👨‍👩‍👧‍👦</span>
            </div>
         </div>
      </section>

    </div>
  );
}
