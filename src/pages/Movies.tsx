import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const movies = [
  {
    id: 1,
    title: "Mamma, ho perso l'aereo",
    year: 1990,
    director: "Chris Columbus",
    writer: "John Hughes",
    producers: "John Hughes, Mark Radcliffe",
    duration: "103 min",
    plot: "Quando la numerosa famiglia McCallister parte per le vacanze di Natale a Parigi, nella fretta e confusione dimentica a casa il figlio più piccolo, Kevin, di 8 anni. Inizialmente entusiasta della sua improvvisa indipendenza, Kevin dovrà presto fare i conti con due maldestri ladri, Harry e Marv, che hanno preso di mira la sua casa. Con ingegno e una serie di trappole ingegnose, Kevin difenderà la sua abitazione, imparando nel frattempo l'importanza della famiglia e il vero spirito del Natale.",
    curiosities: [
      "Il film è entrato nel Guinness dei Primati come la commedia live action con i maggiori incassi di sempre a livello nazionale.",
      "La foto della fidanzata di Buzz è in realtà un ragazzo truccato da ragazza, per evitare di prendere in giro una vera ragazzina.",
    ],
    awards: ["Nomination a 2 Premi Oscar (Miglior colonna sonora, Miglior canzone originale)"],
    reviews: [
      { author: "Mario R.", text: "Un classico intramontabile che guardo ogni Natale!", rating: 5 },
      { author: "Laura B.", text: "Divertente per tutta la famiglia.", rating: 4 }
    ],
    image: "https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=800&q=80"
  },
  {
    id: 2,
    title: "Mamma, ho riperso l'aereo: mi sono smarrito a New York",
    year: 1992,
    director: "Chris Columbus",
    writer: "John Hughes",
    producers: "John Hughes",
    duration: "120 min",
    plot: "Un anno dopo le avventure di Chicago, la famiglia McCallister si prepara per una vacanza in Florida. Questa volta, Kevin si perde in aeroporto e finisce su un volo per New York. Armato della carta di credito del padre, Kevin si stabilisce al lussuoso Plaza Hotel. Tuttavia, la sua vacanza si complica quando si imbatte nuovamente in Harry e Marv, evasi di prigione e pronti a svaligiare un enorme negozio di giocattoli alla vigilia di Natale.",
    curiosities: [
      "Le riprese al Plaza Hotel si sono svolte realmente all'interno della struttura.",
      "Il negozio di giocattoli Duncan's Toy Chest è basato sul vero negozio FAO Schwarz."
    ],
    awards: ["People's Choice Award per il film comico preferito"],
    reviews: [
      { author: "Giovanni F.", text: "Sequel degno del primo, forse anche più divertente!", rating: 5 }
    ],
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80"
  }
];

export default function Movies() {
  const { id } = useParams();
  const navigate = useNavigate();
  const initialIndex = id === '2' ? 1 : 0;
  const [activeTab, setActiveTab] = useState(initialIndex);

  useEffect(() => {
    if (id) {
      setActiveTab(id === '2' ? 1 : 0);
    }
  }, [id]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    navigate(`/film/${index + 1}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        I Film
      </h1>

      <div className="flex justify-center space-x-4 mb-8">
        {movies.map((movie, index) => (
          <button 
            key={movie.id}
            onClick={() => handleTabClick(index)}
            className={`px-6 py-3 rounded-full font-bold transition-colors ${activeTab === index ? 'bg-[#c53030] text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
          >
            {movie.title}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="h-64 w-full bg-cover bg-center" style={{ backgroundImage: `url('${movies[activeTab].image}')` }}></div>
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-[#112240] mb-4">{movies[activeTab].title} ({movies[activeTab].year})</h2>
              
              <h3 className="text-xl font-bold text-[#c53030] mb-2 mt-6">Trama</h3>
              <p className="text-gray-700 leading-relaxed mb-6">{movies[activeTab].plot}</p>

              <h3 className="text-xl font-bold text-[#c53030] mb-2">Curiosità</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {movies[activeTab].curiosities.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
              
              <h3 className="text-xl font-bold text-[#c53030] mb-2 mt-6">Premi</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {movies[activeTab].awards.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
            
            <div className="md:w-1/3 bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-[#112240] mb-4 border-b pb-2">Dettagli Tecnici</h3>
              <div className="space-y-3 text-sm">
                <p><span className="font-bold">Regia:</span> {movies[activeTab].director}</p>
                <p><span className="font-bold">Sceneggiatura:</span> {movies[activeTab].writer}</p>
                <p><span className="font-bold">Produzione:</span> {movies[activeTab].producers}</p>
                <p><span className="font-bold">Durata:</span> {movies[activeTab].duration}</p>
              </div>

              <h3 className="text-lg font-bold text-[#112240] mb-4 mt-8 border-b pb-2">Recensioni Fan</h3>
              <div className="space-y-4 text-sm">
                {movies[activeTab].reviews.map((r, i) => (
                  <div key={i} className="bg-white p-3 rounded border border-gray-200">
                    <div className="text-yellow-500 mb-1">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                    <p className="italic text-gray-600">"{r.text}"</p>
                    <p className="text-right font-bold text-xs mt-2">- {r.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
