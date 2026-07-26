import { Edit3 } from 'lucide-react';

export default function Blog() {
  const posts = [
    { title: "Perché riguardiamo Home Alone ogni Natale?", category: "Riflessioni", author: "Marco B.", date: "12 Dic 2023" },
    { title: "Analisi delle trappole: funzionerebbero davvero?", category: "Approfondimenti", author: "Laura F.", date: "05 Dic 2023" },
    { title: "La colonna sonora: un capolavoro assoluto di John Williams", category: "Musica", author: "Stefano M.", date: "28 Nov 2023" },
    { title: "La psicologia di Kevin McCallister: genio o pericolo pubblico?", category: "Analisi", author: "Giulia C.", date: "15 Nov 2023" }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Il Blog dei Fan
      </h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm mb-12 border-2 border-dashed border-gray-300 text-center">
        <Edit3 size={48} className="mx-auto text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Vuoi scrivere un articolo?</h2>
        <p className="text-gray-600 mb-6">La nostra community è sempre alla ricerca di nuovi punti di vista, teorie e recensioni. Inviaci il tuo pezzo!</p>
        <button className="bg-[#112240] text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors">Contatta la Redazione</button>
      </div>

      <div className="space-y-4">
        {posts.map((post, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between hover:border-[#c53030] transition-colors group">
            <div>
              <span className="bg-red-50 text-[#c53030] text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">{post.category}</span>
              <h3 className="text-xl font-bold text-[#112240] mt-3 mb-1 group-hover:text-[#c53030] transition-colors">{post.title}</h3>
              <p className="text-sm text-gray-500">Di <span className="font-bold">{post.author}</span> • {post.date}</p>
            </div>
            <button className="mt-4 sm:mt-0 text-[#15803d] font-bold text-sm hover:underline whitespace-nowrap">Leggi articolo →</button>
          </div>
        ))}
      </div>
    </div>
  )
}
