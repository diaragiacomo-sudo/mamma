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
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Macaulay_Culkin_1991_B.jpg/500px-Macaulay_Culkin_1991_B.jpg"
  },
  {
    name: "Harry Lyme",
    description: "Il 'cervello' dei Banditi del Rubinetto (e poi Banditi Appiccicosi). Si traveste da poliziotto per perlustrare le case da svaligiare. È collerico e molto determinato.",
    traits: ["Astuto", "Irascibile", "Testardo", "Dente d'oro"],
    evolution: "Da ladro metodico a criminale ossessionato dalla vendetta contro un bambino. Nel secondo film perde quasi completamente la testa pur di catturare Kevin.",
    quotes: [
      "Noi siamo i banditi del rubinetto!",
      "Voglio quel ragazzino!"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Cathy_Moriarty_and_Joe_Pesci%2C_1980.jpg/500px-Cathy_Moriarty_and_Joe_Pesci%2C_1980.jpg"
  },
  {
    name: "Marv Merchants",
    description: "Il 'braccio' e comic-relief del duo. Ha il vizio di lasciare i rubinetti aperti nelle case svaligiate come 'firma'. Non brilla per intelligenza.",
    traits: ["Goffo", "Superstizioso", "Terrorizzato dai ragni", "Fedele"],
    evolution: "Nel primo film è vittima delle trappole peggiori (chiodo nel piede, ferro da stiro in faccia). Nel secondo film non impara la lezione e finisce per subire danni ancora più catastrofici (mattoni in testa, folgorazione).",
    quotes: [
      "I banditi del rubinetto colpiscono ancora!",
      "Wow... che buco!"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/DanielStern09TIFF.jpg/500px-DanielStern09TIFF.jpg"
  },
  {
    name: "Kate McCallister",
    description: "La madre di Kevin. Si rende conto di aver dimenticato il figlio in aereo a metà del volo per Parigi. Fa di tutto per tornare a casa.",
    traits: ["Premurosa", "Determinata", "Testarda", "Pronta a tutto"],
    evolution: "Viaggia da Parigi in aereo, treno e furgoncino (con una banda di suonatori di polka) pur di raggiungere Kevin e rimediare al suo errore.",
    quotes: [
      "Kevin!!!",
      "Tornerò a casa, fosse l'ultima cosa che faccio!"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Catherine_O%27Hara_at_SCTV_Day_Toronto_1995_%28f200_s1281_fl2251%29.jpg/500px-Catherine_O%27Hara_at_SCTV_Day_Toronto_1995_%28f200_s1281_fl2251%29.jpg"
  },
  {
    name: "Peter McCallister",
    description: "Il padre di Kevin. Più rilassato della moglie, cerca di mantenere la calma, ma è spesso sopraffatto dal caos generato dalla sua numerosa famiglia.",
    traits: ["Paziente", "Distratto", "Pragmatico"],
    evolution: "Cerca di gestire la crisi in modo razionale e, insieme al resto della famiglia, attende a Parigi un volo di ritorno per raggiungere Kate e Kevin.",
    quotes: [
      "Non riesco a trovare il passaporto...",
      "Calma, risolveremo tutto."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/JohnHeardActor2010.png/500px-JohnHeardActor2010.png"
  },
  {
    name: "Buzz McCallister",
    description: "Il fratello maggiore di Kevin. Bullo, prepotente e sempre pronto a metterlo nei guai.",
    traits: ["Bullo", "Egoista", "Collezionista di tarantole"],
    evolution: "Alla fine dei film, dimostra (seppur raramente) un pizzico di affetto e rispetto per il fratellino, riconoscendogli qualche merito.",
    quotes: [
      "Non ti farei dormire nella mia stanza nemmeno se...",
      "Guarda cosa hai fatto, piccolo idiota!"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Devin_Ratray_2007.png"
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
                    <div key={index} className="bg-white rounded-xl shadow-md p-8 border-l-4 border-[#112240] flex flex-col md:flex-row gap-8">
                        <div className="md:w-1/3 flex flex-col items-center">
                            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#112240] shadow-lg mb-4">
                                <img src={char.image} alt={char.name} className="w-full h-full object-cover" />
                            </div>
                            <h2 className="text-3xl font-bold text-[#112240] text-center">{char.name}</h2>
                        </div>
                        <div className="md:w-2/3">
                            <p className="text-lg text-gray-700 mb-6">{char.description}</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-bold text-[#c53030] mb-2 uppercase text-sm tracking-wider">Caratteristiche</h3>
                                    <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                                        {char.traits.map((t, i) => <li key={i}>{t}</li>)}
                                    </ul>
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
                            <div className="bg-gray-50 p-4 rounded-lg mt-6">
                                <h3 className="font-bold text-[#c53030] mb-2 uppercase text-sm tracking-wider">Evoluzione</h3>
                                <p className="text-sm text-gray-600">{char.evolution}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
