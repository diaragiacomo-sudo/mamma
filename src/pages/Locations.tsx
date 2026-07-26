import { MapPin, Info } from 'lucide-react';

const locations = [
  {
    name: "La casa dei McCallister",
    city: "Winnetka, Illinois",
    description: "La vera casa si trova al 671 Lincoln Ave, Winnetka (un sobborgo di Chicago). Solo gli esterni e alcune riprese iniziali al piano terra sono stati girati qui. Per il resto, la produzione ha costruito l'interno della casa in una palestra scolastica locale per avere spazio per gli stunt.",
    touristInfo: "È una residenza privata, ma rimane una popolarissima meta per i fan che si scattano foto all'esterno."
  },
  {
    name: "Il Plaza Hotel",
    city: "New York City, NY",
    description: "L'iconico hotel di lusso in cui Kevin prenota una suite nel secondo film usufruendo della carta di credito del padre. La maggior parte delle scene interne ed esterne sono state girate realmente al Plaza.",
    touristInfo: "Situato all'incrocio tra la 5th Avenue e Central Park South. L'hotel ha offerto in passato pacchetti 'Home Alone 2' completi di gelato gigante in camera."
  },
  {
    name: "Duncan's Toy Chest",
    city: "New York / Chicago",
    description: "Il magico negozio di giocattoli di New York era basato sul vero FAO Schwarz sulla 5th Avenue, ma l'esterno è stato filmato al Rookery Building a Chicago, mentre gli interni sono stati costruiti in un teatro di posa.",
    touristInfo: "FAO Schwarz è situato al Rockefeller Center e rimane un luogo magico per lo shopping di giocattoli."
  },
  {
    name: "Rockefeller Center",
    city: "New York City, NY",
    description: "Il luogo in cui Kevin e sua madre si riuniscono alla fine del secondo film, sotto il gigantesco albero di Natale.",
    touristInfo: "Una delle attrazioni natalizie più famose di New York. L'albero viene acceso ogni anno tra fine novembre e inizio dicembre."
  },
  {
    name: "Central Park",
    city: "New York City, NY",
    description: "Diverse scene del secondo film si svolgono qui, inclusi gli incontri con la signora dei piccioni e la fuga in carrozza dai ladri (Gapstow Bridge, Bethesda Terrace).",
    touristInfo: "Visite guidate nel parco offrono spesso percorsi dedicati alle location cinematografiche."
  }
];

export default function Locations() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
                Location
            </h1>
            <p className="text-center text-gray-600 mb-12">I luoghi reali che hanno fatto da sfondo alle avventure di Kevin.</p>

            <div className="grid gap-8">
                {locations.map((loc, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
                        <div className="bg-[#112240] w-full md:w-1/3 p-8 flex flex-col items-center justify-center text-white relative min-h-[200px]">
                            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]"></div>
                            <MapPin size={48} className="text-[#c53030] mb-4 relative z-10" />
                            <h3 className="text-xl font-bold text-center relative z-10">{loc.city}</h3>
                        </div>
                        <div className="p-6 md:w-2/3">
                            <h2 className="text-2xl font-bold text-[#c53030] mb-4">{loc.name}</h2>
                            <p className="text-gray-700 mb-6 leading-relaxed">{loc.description}</p>
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 flex items-start space-x-3">
                                <Info className="text-blue-500 shrink-0 mt-0.5" size={20} />
                                <p className="text-sm text-blue-900"><span className="font-bold">Info per turisti:</span> {loc.touristInfo}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
