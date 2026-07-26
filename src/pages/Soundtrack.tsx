import { Music, Play } from 'lucide-react';

const soundtrackData = [
  {
    title: "Mamma, ho perso l'aereo (1990)",
    composer: "John Williams",
    tracks: [
      "Somewhere in My Memory (Main Title)",
      "Star of Bethlehem",
      "The House",
      "We Overslept Again",
      "Carol of the Bells",
      "Setting the Trap"
    ],
    curiosity: "La colonna sonora è stata nominata a due Premi Oscar: Miglior Colonna Sonora Originale e Miglior Canzone Originale ('Somewhere in My Memory')."
  },
  {
    title: "Mamma, ho riperso l'aereo (1992)",
    composer: "John Williams",
    tracks: [
      "Somewhere in My Memory (Home Alone 2 version)",
      "Plaza Hotel",
      "Duncan's Toy Store",
      "Turtle Doves",
      "Christmas Star",
      "Merry Christmas, Merry Christmas"
    ],
    curiosity: "Williams ha ripreso i temi principali del primo film arricchendoli con nuovi arrangiamenti orchestrali e cori natalizi."
  }
];

export default function Soundtrack() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Colonna Sonora
      </h1>
      <div className="text-center mb-12">
        <p className="text-gray-600 mb-4">Le indimenticabili musiche composte dal leggendario John Williams che hanno definito l'atmosfera natalizia della saga.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {soundtrackData.map((album, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#15803d]">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-[#15803d] text-white p-3 rounded-full">
                <Music size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#112240]">{album.title}</h2>
                <p className="text-sm text-gray-500">Compositore: {album.composer}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-[#112240] mb-3 text-sm uppercase">Brani Principali</h3>
              <ul className="space-y-2">
                {album.tracks.map((track, i) => (
                  <li key={i} className="flex items-center space-x-3 text-sm text-gray-700 bg-gray-50 p-2 rounded">
                    <Play size={14} className="text-[#c53030]" />
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-[#15803d] p-4 text-sm text-green-900 italic">
              {album.curiosity}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
