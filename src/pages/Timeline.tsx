export default function Timeline() {
  const events = [
    { year: "1989", title: "L'Idea Originale", desc: "John Hughes concepisce l'idea del film durante le riprese di 'Io e lo zio Buck', capendo il potenziale di Macaulay Culkin." },
    { year: "1990 (Feb-Mag)", title: "Le Riprese", desc: "Le riprese principali si svolgono tra Chicago e i suoi sobborghi. L'interno della casa viene ricreato in una palestra." },
    { year: "16 Nov 1990", title: "Uscita nelle sale USA", desc: "Il film debutta e diventa un successo immediato, rimanendo in cima al box office per 12 settimane consecutive." },
    { year: "Gennaio 1991", title: "Uscita in Italia", desc: "Mamma, ho perso l'aereo arriva nelle sale cinematografiche italiane, conquistando il pubblico del nostro paese." },
    { year: "20 Nov 1992", title: "Il Sequel", desc: "Esce nelle sale 'Mamma, ho riperso l'aereo: mi sono smarrito a New York', replicando il successo del capostipite." },
    { year: "Oggi", title: "Un Classico Intramontabile", desc: "I film continuano ad essere un appuntamento televisivo e in streaming irrinunciabile per milioni di famiglie ogni Natale." }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-12 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Timeline della Saga
      </h1>
      
      <div className="relative border-l-4 border-[#112240] ml-3 md:ml-6 space-y-12 pb-8 mt-12">
        {events.map((event, idx) => (
          <div key={idx} className="relative pl-8 md:pl-12">
            {/* Dot */}
            <div className="absolute w-6 h-6 bg-[#c53030] rounded-full -left-[15px] top-1 border-4 border-white shadow"></div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <span className="text-[#c53030] font-black text-xl mb-2 block">{event.year}</span>
              <h3 className="text-xl font-bold text-[#112240] mb-2">{event.title}</h3>
              <p className="text-gray-600">{event.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
