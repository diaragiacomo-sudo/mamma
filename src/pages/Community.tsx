import { Users, MessageCircle } from 'lucide-react';

export default function Community() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-center">
      <h1 className="text-4xl font-black text-[#c53030] mb-6 uppercase" style={{ fontFamily: 'Georgia, serif' }}>
        Community
      </h1>
      <p className="text-lg text-gray-700 mb-12">Unisciti a migliaia di appassionati per discutere dei film, condividere meme e partecipare a sfide esclusive!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#15803d] flex flex-col h-full">
          <Users size={48} className="mx-auto text-[#15803d] mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-[#112240]">Area Membri</h2>
          <p className="text-gray-600 mb-8 flex-grow">Crea il tuo profilo personalizzato, ottieni badge speciali completando i quiz, e scala la classifica assoluta dei super fan.</p>
          <button className="bg-[#15803d] text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition-colors w-full">Registrati Gratis</button>
        </div>
        
        <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#ca8a04] flex flex-col h-full">
          <MessageCircle size={48} className="mx-auto text-[#ca8a04] mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-[#112240]">Forum di Discussione</h2>
          <p className="text-gray-600 mb-8 flex-grow">Accedi alle bacheche per scambiare opinioni sulle scene tagliate, condividere le tue teorie e organizzare visioni di gruppo.</p>
          <button className="bg-[#ca8a04] text-white px-8 py-3 rounded-full font-bold hover:bg-yellow-600 transition-colors w-full text-black">Entra nel Forum</button>
        </div>
      </div>

      <div className="bg-[#112240] text-white p-8 rounded-xl shadow-lg mt-8 text-left flex flex-col md:flex-row items-center justify-between">
        <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="text-2xl font-bold mb-2">Sei già registrato?</h3>
            <p className="text-gray-300">Effettua il login per accedere al tuo pannello utente e alle discussioni private.</p>
        </div>
        <button className="bg-white text-[#112240] px-8 py-3 rounded font-bold hover:bg-gray-200 transition-colors whitespace-nowrap">
            Accedi ora
        </button>
      </div>
    </div>
  )
}
