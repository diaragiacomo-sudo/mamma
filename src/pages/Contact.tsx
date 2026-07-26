export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Contatti
      </h1>
      
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <p className="text-gray-600 mb-8 text-center text-lg">Hai domande, suggerimenti o vuoi collaborare con noi? Compila il modulo sottostante.</p>
        
        <form className="space-y-6" onSubmit={e => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nome</label>
              <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c53030] focus:border-transparent transition-all" placeholder="Il tuo nome" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c53030] focus:border-transparent transition-all" placeholder="La tua email" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Oggetto</label>
            <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c53030] focus:border-transparent transition-all" placeholder="Oggetto del messaggio" />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Messaggio</label>
            <textarea className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c53030] focus:border-transparent transition-all h-40 resize-y" placeholder="Scrivi qui il tuo messaggio..."></textarea>
          </div>
          
          <button className="bg-[#c53030] text-white px-8 py-4 rounded-lg font-bold hover:bg-red-800 transition-colors w-full text-lg shadow-md">
            Invia Messaggio
          </button>
        </form>
      </div>
    </div>
  )
}
