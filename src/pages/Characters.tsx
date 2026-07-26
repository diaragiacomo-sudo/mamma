import { User } from 'lucide-react';

const characters = [
  {
    name: "Kevin McCallister",
    description: "L'eroe della storia. A soli 8 anni (10 nel sequel) dimostra un ingegno fuori dal comune. Inizialmente desidera solo che la sua famiglia scompaia, ma presto scopre il valore dei suoi cari.",
    traits: ["Creativo", "Coraggioso", "Indipendente", "Goloso di gelato e pizza al formaggio"],
    evolution: "Nel primo film impara a sconfiggere le sue paure infantili (come la fornace in cantina e il vecchio Marley). Nel secondo, usa le sue abilità per fare del bene (salvando il negozio di giocattoli) e impara il valore dell'amicizia dalla signora dei piccioni.",
    quotes: [
      "Ho fatto sparire la mia famiglia!",
      "Tenete il resto, luridi bastardi!",
      "Questo è il mio territorio e io lo difenderò!"
    ]
  },
  {
    name: "Harry Lyme",
    description: "Il 'cervello' dei Banditi del Rubinetto (e poi Banditi Appiccicosi). Si traveste da poliziotto per perlustrare le case da svaligiare. È collerico e molto determinato.",
    traits: ["Astuto", "Irascibile", "Testardo", "Dente d'oro"],
    evolution: "Da ladro metodico a criminale ossessionato dalla vendetta contro un bambino. Nel secondo film perde quasi completamente la testa pur di catturare Kevin.",
    quotes: [
      "Noi siamo i banditi del rubinetto!",
      "Voglio quel ragazzino!"
    ]
  },
  {
    name: "Marv Merchants",
    description: "Il 'braccio' e comic-relief del duo. Ha il vizio di lasciare i rubinetti aperti nelle case svaligiate come 'firma'. Non brilla per intelligenza.",
    traits: ["Goffo", "Superstizioso", "Terrorizzato dai ragni", "Fedele"],
    evolution: "Nel primo film è vittima delle trappole peggiori (chiodo nel piede, ferro da stiro in faccia). Nel secondo film non impara la lezione e finisce per subire danni ancora più catastrofici (mattoni in testa, folgorazione).",
    quotes: [
      "I banditi del rubinetto colpiscono ancora!",
      "Wow... che buco!"
    ]
  }
];

export default function Characters() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
                Personaggi
            </h1>
            <div className="space-y-8 max-w-5xl mx-auto">
                {characters.map((char, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md p-8 border-l-4 border-[#112240]">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="bg-[#112240] text-white p-3 rounded-full">
                                <User size={24} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#112240]">{char.name}</h2>
                        </div>
                        <p className="text-lg text-gray-700 mb-6">{char.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-bold text-[#c53030] mb-2 uppercase text-sm tracking-wider">Caratteristiche</h3>
                                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                                    {char.traits.map((t, i) => <li key={i}>{t}</li>)}
                                </ul>
                            </div>
                            
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-bold text-[#c53030] mb-2 uppercase text-sm tracking-wider">Evoluzione</h3>
                                <p className="text-sm text-gray-600">{char.evolution}</p>
                            </div>
                            
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-bold text-[#c53030] mb-2 uppercase text-sm tracking-wider">Citazioni Famose</h3>
                                <div className="space-y-2">
                                    {char.quotes.map((q, i) => (
                                        <p key={i} className="text-sm italic text-gray-600 border-l-2 border-gray-300 pl-2">"{q}"</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
