import { useState } from 'react';
import { HelpCircle, Trophy } from 'lucide-react';

const questions = [
  {
    question: "Quanti anni ha Kevin nel primo film?",
    options: ["7", "8", "9", "10"],
    correct: 1
  },
  {
    question: "Dove va in vacanza la famiglia McCallister nel primo film?",
    options: ["Florida", "Londra", "Parigi", "Roma"],
    correct: 2
  },
  {
    question: "Qual è il nome dei due ladri?",
    options: ["Harry e Marv", "Frank e Biff", "Joe e Daniel", "Tom e Jerry"],
    correct: 0
  },
  {
    question: "In che città Kevin si smarrisce nel secondo film?",
    options: ["Chicago", "Miami", "New York", "Los Angeles"],
    correct: 2
  }
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentQ].correct) setScore(score + 1);
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-4xl font-black text-[#c53030] mb-8 uppercase text-center" style={{ fontFamily: 'Georgia, serif' }}>
        Quiz Interattivo
      </h1>

      <div className="bg-white rounded-2xl shadow-xl p-8 border-t-8 border-[#ca8a04]">
        {!showResult ? (
          <div>
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <span className="text-gray-500 font-bold text-sm uppercase">Domanda {currentQ + 1} di {questions.length}</span>
              <span className="text-[#ca8a04] font-bold">Livello Facile</span>
            </div>
            
            <h2 className="text-2xl font-bold text-[#112240] mb-8 text-center flex flex-col items-center justify-center space-y-4">
              <HelpCircle className="text-[#c53030]" size={48} />
              <span>{questions[currentQ].question}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentQ].options.map((opt, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="bg-gray-50 hover:bg-[#112240] hover:text-white border border-gray-200 text-[#112240] font-bold py-4 px-6 rounded-lg transition-colors text-left"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Trophy size={64} className="text-[#ca8a04] mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-[#112240] mb-4">Quiz Completato!</h2>
            <p className="text-xl mb-8">
              Hai risposto correttamente a <span className="text-[#c53030] font-black">{score}</span> domande su {questions.length}.
            </p>
            <button 
              onClick={reset}
              className="bg-[#15803d] hover:bg-green-800 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              Riprova il quiz
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
