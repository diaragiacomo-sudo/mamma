import { useState } from 'react';

const castMembers = [
  {
    id: 1,
    name: "Macaulay Culkin",
    role: "Kevin McCallister",
    bio: "Macaulay Culkin è diventato una star internazionale proprio grazie al ruolo di Kevin in Mamma, ho perso l'aereo. Nato a New York nel 1980, ha iniziato a recitare giovanissimo.",
    movies: ["Io e lo zio Buck (1989)", "Mamma, ho perso l'aereo (1990)", "Papà, ho trovato un amico (1991)", "Mamma, ho riperso l'aereo (1992)", "Richie Rich (1994)"],
    curiosities: ["John Hughes gli consigliò di fare il provino per Home Alone dopo aver lavorato con lui in 'Io e lo zio Buck'."],
    awards: ["Young Artist Award", "Nomination ai Golden Globe"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Macaulay_Culkin_1991_B.jpg/500px-Macaulay_Culkin_1991_B.jpg"
  },
  {
    id: 2,
    name: "Joe Pesci",
    role: "Harry Lyme",
    bio: "Attore premio Oscar, noto per i suoi ruoli in film gangster come Quei bravi ragazzi e Casinò, in Home Alone interpreta il goffo ma spietato ladro Harry.",
    movies: ["Toro scatenato (1980)", "Arma letale 2 (1989)", "Quei bravi ragazzi (1990)", "Mio cugino Vincenzo (1992)"],
    curiosities: ["Evitava Macaulay Culkin sul set per fargli credere di essere davvero cattivo e fargli avere paura di lui."],
    awards: ["Premio Oscar come Miglior attore non protagonista (Quei bravi ragazzi)"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Cathy_Moriarty_and_Joe_Pesci%2C_1980.jpg/500px-Cathy_Moriarty_and_Joe_Pesci%2C_1980.jpg"
  },
  {
    id: 3,
    name: "Daniel Stern",
    role: "Marv Merchants",
    bio: "Attore comico e doppiatore, noto per la sua stazza e la sua comicità fisica, interpreta Marv, il partner meno sveglio di Harry.",
    movies: ["Scappo dalla città (1991)", "Mamma, ho perso l'aereo (1990)", "Mamma, ho riperso l'aereo (1992)"],
    curiosities: ["L'urlo di Marv quando vede la tarantola è stato mimato; il vero urlo è stato registrato in post-produzione per non spaventare il ragno."],
    awards: ["American Comedy Award (nomination)"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/DanielStern09TIFF.jpg/500px-DanielStern09TIFF.jpg"
  },
  {
    id: 4,
    name: "Catherine O'Hara",
    role: "Kate McCallister",
    bio: "Attrice canadese-americana nota per la sua versatilità in commedie e film drammatici. Interpreta la madre determinata di Kevin.",
    movies: ["Beetlejuice (1988)", "Nightmare Before Christmas (1993)", "Schitt's Creek (Serie TV)"],
    curiosities: ["Macaulay Culkin la chiama ancora 'Mamma' quando si incontrano."],
    awards: ["Emmy Award", "Golden Globe"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Catherine_O%27Hara_at_SCTV_Day_Toronto_1995_%28f200_s1281_fl2251%29.jpg/500px-Catherine_O%27Hara_at_SCTV_Day_Toronto_1995_%28f200_s1281_fl2251%29.jpg"
  },
  {
    id: 5,
    name: "John Heard",
    role: "Peter McCallister",
    bio: "Attore teatrale e cinematografico. Nel film interpreta il padre di Kevin, un uomo d'affari che si ritrova a gestire l'ansia e la confusione del viaggio dimenticando il figlio a casa.",
    movies: ["Il bacio della pantera (1982)", "Big (1988)", "Risvegli (1990)", "Mamma, ho riperso l'aereo (1992)", "I Soprano (Serie TV)"],
    curiosities: ["Pensava che il film sarebbe stato un fallimento, ma dopo averne visto il successo si scusò con il regista Chris Columbus."],
    awards: ["Emmy Award (nomination)"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/JohnHeardActor2010.png/500px-JohnHeardActor2010.png"
  },
  {
    id: 6,
    name: "Devin Ratray",
    role: "Buzz McCallister",
    bio: "Interpreta il fratello maggiore prepotente e bullo di Kevin, famoso per la sua collezione di oggetti stravaganti e la sua immancabile tarantola.",
    movies: ["Piccole canaglie (1993)", "Dennis la minaccia (1993)", "Nebraska (2013)", "Hustlers (2019)"],
    curiosities: ["La foto della fidanzata di Buzz che Kevin trova nella sua stanza era in realtà la foto di un ragazzo truccato, perché il regista pensava fosse troppo crudele prendere in giro una vera ragazza."],
    awards: ["MTV Movie Awards (nomination)"],
    image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Devin_Ratray_2007.png"
  },
];

export default function Cast() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
                Cast Originale
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {castMembers.map(member => (
                    <div key={member.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
                        <div className="w-full md:w-2/5 h-64 md:h-auto bg-cover bg-center" style={{ backgroundImage: `url('${member.image}')` }}></div>
                        <div className="p-6 md:w-3/5">
                            <h2 className="text-2xl font-bold text-[#112240] mb-1">{member.name}</h2>
                            <h3 className="text-md font-bold text-[#c53030] mb-4">Ruolo: {member.role}</h3>
                            <p className="text-gray-700 mb-4 text-sm">{member.bio}</p>
                            
                            <div className="mb-4">
                                <h4 className="font-bold text-xs text-[#112240] border-b pb-1 mb-2 uppercase tracking-wider">Filmografia Essenziale</h4>
                                <ul className="list-disc pl-5 text-xs text-gray-600 space-y-1">
                                    {member.movies.map((m, i) => <li key={i}>{m}</li>)}
                                </ul>
                            </div>
                            
                            <div className="mb-4">
                                <h4 className="font-bold text-xs text-[#112240] border-b pb-1 mb-2 uppercase tracking-wider">Curiosità</h4>
                                <ul className="list-disc pl-5 text-xs text-gray-600 space-y-1">
                                    {member.curiosities.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                            </div>
                            
                            <div>
                                <h4 className="font-bold text-xs text-[#112240] border-b pb-1 mb-2 uppercase tracking-wider">Premi</h4>
                                <ul className="list-disc pl-5 text-xs text-gray-600 space-y-1">
                                    {member.awards.map((a, i) => <li key={i}>{a}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
