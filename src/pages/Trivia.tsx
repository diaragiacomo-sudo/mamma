import { Lightbulb } from 'lucide-react';

const triviaList = [
    {
        title: "La mappa delle trappole",
        content: "La mappa che Kevin disegna per pianificare le trappole è stata disegnata da Macaulay Culkin in persona.",
        category: "Dietro le quinte"
    },
    {
        title: "Neve al purè di patate",
        content: "La neve finta usata nel film era composta principalmente da fiocchi di patate (purè liofilizzato). Dopo qualche giorno, iniziò a puzzare terribilmente sul set.",
        category: "Effetti speciali"
    },
    {
        title: "Il film gangster fittizio",
        content: "Il film in bianco e nero che Kevin guarda, intitolato 'Angels with Filthy Souls' (Angeli con anime sporche), non è un vero film. Le scene furono girate appositamente per 'Mamma, ho perso l'aereo', omaggiando il vero film gangster 'Angeli con la faccia sporca' (1938).",
        category: "Scene iconiche"
    },
    {
        title: "L'improvvisazione di John Candy",
        content: "L'attore John Candy, che interpreta Gus Polinski (il re della polka del Midwest), improvvisò quasi tutte le sue battute. Ha girato le sue scene in una sessione ininterrotta di 23 ore.",
        category: "Aneddoti"
    },
    {
        title: "La tarantola vera",
        content: "La tarantola messa sul volto di Daniel Stern era vera. Stern acconsentì a patto di fare la scena in un solo ciak. Mimò l'urlo per non spaventare il ragno; l'audio fu aggiunto dopo.",
        category: "Dietro le quinte"
    },
    {
        title: "Un cammeo speciale",
        content: "Nel secondo film, c'è un noto cammeo di Donald Trump nella hall del Plaza Hotel. In quel periodo era il proprietario dell'albergo e acconsentì alle riprese solo a patto di apparire nel film.",
        category: "Location"
    },
    {
        title: "I piedi nudi di Marv",
        content: "I piedi nudi di Marv che camminano sugli addobbi natalizi erano in realtà dei calzari di gomma speciale color carne. Gli addobbi rotti erano fatti di zucchero caramellato.",
        category: "Effetti speciali"
    },
    {
        title: "Il poster",
        content: "La locandina del film con Kevin che si tiene le mani sulle guance urlando è basata sul famoso quadro 'L'urlo' di Edvard Munch.",
        category: "Dietro le quinte"
    }
];

export default function Trivia() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <h1 className="text-4xl font-black text-[#c53030] mb-4 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
                Curiosità
            </h1>
            <p className="text-center text-gray-600 mb-12">Scopri i segreti, gli aneddoti e i dettagli nascosti della saga natalizia più amata di sempre.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {triviaList.map((trivia, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-sm p-6 border-t-4 border-[#ca8a04] hover:shadow-md transition-shadow flex flex-col">
                        <div className="flex items-center space-x-2 mb-4 text-[#ca8a04]">
                            <Lightbulb size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">{trivia.category}</span>
                        </div>
                        <h3 className="text-xl font-bold text-[#112240] mb-3">{trivia.title}</h3>
                        <p className="text-gray-700 text-sm leading-relaxed flex-grow">{trivia.content}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
