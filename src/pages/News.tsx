export default function News() {
  const news = [
    { title: "30° Anniversario del primo film: ecco le iniziative speciali!", date: "16 Nov 2020", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400&q=80", excerpt: "Scopri come il cast e i fan stanno celebrando questo traguardo storico..." },
    { title: "Curiosità: 12 errori che forse non hai mai notato!", date: "10 Nov 2020", img: "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=400&q=80", excerpt: "Dalle comparse distratte ai problemi di continuità, ecco gli errori più divertenti." },
    { title: "Edizione 4K in arrivo per entrambi i film!", date: "05 Nov 2020", img: "https://images.unsplash.com/photo-1544473244-c68991d2d3a7?w=400&q=80", excerpt: "La 20th Century Studios ha annunciato una nuova rimasterizzazione ad altissima definizione per il mercato home video." },
    { title: "Macaulay Culkin ricrea le scene iconiche", date: "20 Dic 2018", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80", excerpt: "Uno spot pubblicitario diventato subito virale che ha fatto impazzire i nostalgici degli anni '90." },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Ultime Notizie
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url('${item.img}')` }}></div>
            <div className="p-6">
              <span className="text-sm text-gray-500 font-bold">{item.date}</span>
              <h2 className="text-xl font-bold text-[#112240] mt-2 mb-3">{item.title}</h2>
              <p className="text-gray-700 text-sm mb-4">{item.excerpt}</p>
              <button className="text-[#c53030] font-bold text-sm hover:underline">Leggi tutto →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
