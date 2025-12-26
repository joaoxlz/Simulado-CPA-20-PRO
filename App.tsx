import React, { useState, useMemo, useEffect } from 'react';
import { bancoDeQuestoes } from './constants';
import { AppState, Question } from './types';
import { ProgressBar } from './components/ProgressBar';
import { OptionButton } from './components/OptionButton';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<AppState>(AppState.START);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  
  // Estado para aba selecionada: 0 = Geral, 1-7 = Simulados Específicos
  const [selectedSimuladoTab, setSelectedSimuladoTab] = useState<number>(0);
  
  // Filtra as questões disponíveis baseadas na aba
  const filteredPool = useMemo(() => {
    if (selectedSimuladoTab === 0) return bancoDeQuestoes;
    return bancoDeQuestoes.filter(q => q.simulado === selectedSimuladoTab);
  }, [selectedSimuladoTab]);

  const [numQuestionsSelection, setNumQuestionsSelection] = useState<number>(10);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);

  // Ajusta o número de questões selecionadas se o pool diminuir
  useEffect(() => {
    if (numQuestionsSelection > filteredPool.length) {
      setNumQuestionsSelection(filteredPool.length);
    } else if (numQuestionsSelection === 0 && filteredPool.length > 0) {
        setNumQuestionsSelection(Math.min(filteredPool.length, 10));
    }
  }, [filteredPool, numQuestionsSelection]);

  const currentQuestion = useMemo(() => activeQuestions[currentIdx], [activeQuestions, currentIdx]);

  const shuffleArray = (array: any[]) => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  const handleStart = () => {
    const shuffled = shuffleArray(filteredPool);
    const selected = shuffled.slice(0, numQuestionsSelection);
    
    setActiveQuestions(selected);
    setGameState(AppState.QUIZ);
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setShowFeedback(false);
  };

  const handleSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    if (index === currentQuestion.correta) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setGameState(AppState.RESULT);
    }
  };

  const restartQuiz = () => {
    if (gameState === AppState.QUIZ) {
      if (!confirm("Deseja realmente sair do simulado atual? Seu progresso será perdido.")) {
        return;
      }
    }
    setGameState(AppState.START);
  };

  const renderStart = () => (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-200">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
          Simulado CPA-20
        </h1>
        <p className="text-xl text-slate-500 mb-10 leading-relaxed">
          Escolha um simulado específico ou pratique com o banco geral de questões.
        </p>

        {/* Abas de Simulado */}
        <div className="mb-10">
          <label className="block text-slate-700 font-bold mb-4 text-lg">Selecione o Simulado:</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => setSelectedSimuladoTab(0)}
              className={`py-3 px-4 rounded-xl font-bold transition-all ${selectedSimuladoTab === 0 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Geral
            </button>
            {[1, 2, 3, 4, 5, 6, 7].map(num => (
              <button
                key={num}
                onClick={() => setSelectedSimuladoTab(num)}
                className={`py-3 px-4 rounded-xl font-bold transition-all ${selectedSimuladoTab === num ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Simulado {num}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl mb-10 border border-slate-200">
          <label className="block text-slate-700 font-bold mb-4 text-lg">
            Quantas questões deseja responder?
          </label>
          <div className="flex items-center gap-6">
            <input
              type="range"
              min="1"
              max={filteredPool.length}
              value={numQuestionsSelection}
              onChange={(e) => setNumQuestionsSelection(parseInt(e.target.value))}
              className="flex-grow h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="w-16 text-2xl font-black text-blue-600 bg-white border rounded-xl py-2 px-3 shadow-sm">
              {numQuestionsSelection}
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-400 font-medium italic">
            * Disponíveis para esta seleção: {filteredPool.length} questões.
          </p>
        </div>

        <button
          onClick={handleStart}
          disabled={filteredPool.length === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-5 px-8 rounded-2xl text-2xl transition-all active:scale-[0.98] shadow-lg shadow-blue-500/30"
        >
          {selectedSimuladoTab === 0 ? 'Iniciar Simulado Geral' : `Iniciar Simulado ${selectedSimuladoTab}`}
        </button>
      </div>
    </div>
  );

  const renderQuiz = () => (
    <div className="pt-24 pb-10 px-4 max-w-4xl mx-auto">
      <ProgressBar current={currentIdx + 1} total={activeQuestions.length} />
      
      <div className="flex justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={restartQuiz}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold transition-all shadow-sm group"
          >
            <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">Sair</span>
          </button>
          <span className="text-slate-400 font-semibold tracking-widest uppercase text-xs sm:text-sm">
            {selectedSimuladoTab === 0 ? 'Geral' : `Simulado ${selectedSimuladoTab}`} | Questão {currentIdx + 1}/{activeQuestions.length}
          </span>
        </div>
        
        <div className="bg-white px-4 py-2 rounded-xl border shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm font-bold text-slate-700">Acertos: {score}</span>
        </div>
      </div>

      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-100 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-10 leading-tight">
          {currentQuestion.pergunta}
        </h2>

        <div className="space-y-4">
          {currentQuestion.opcoes.map((op, idx) => (
            <OptionButton
              key={idx}
              text={op}
              index={idx}
              isSelected={selectedOption === idx}
              isCorrect={idx === currentQuestion.correta}
              showFeedback={showFeedback}
              disabled={showFeedback}
              onClick={handleSelect}
            />
          ))}
        </div>
      </div>

      {showFeedback && (
        <div className="flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            onClick={handleNext}
            className="w-full md:w-auto min-w-[300px] bg-slate-800 hover:bg-slate-900 text-white font-bold py-5 px-10 rounded-2xl text-xl transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-3"
          >
            {currentIdx + 1 < activeQuestions.length ? 'Próxima Questão' : 'Ver Resultado'}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );

  const renderResult = () => {
    const percentage = Math.round((score / activeQuestions.length) * 100);
    const isApproved = percentage >= 70;

    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${isApproved ? 'bg-green-100' : 'bg-red-100'}`}>
            {isApproved ? (
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          
          <h1 className="text-4xl font-extrabold text-slate-800 mb-2">
            Simulado Finalizado!
          </h1>
          <p className="text-slate-500 text-lg mb-8">
            Resultado do {selectedSimuladoTab === 0 ? 'Simulado Geral' : `Simulado ${selectedSimuladoTab}`}
          </p>

          <div className="bg-slate-50 rounded-2xl p-8 mb-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Aproveitamento</p>
                <p className={`text-5xl font-black ${isApproved ? 'text-green-600' : 'text-red-600'}`}>
                  {percentage}%
                </p>
              </div>
              <div className="text-center border-l border-slate-200">
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Total de Acertos</p>
                <p className="text-5xl font-black text-slate-800">
                  {score}<span className="text-2xl text-slate-400 font-bold">/{activeQuestions.length}</span>
                </p>
              </div>
            </div>
            {isApproved ? (
              <p className="mt-6 text-green-700 font-medium bg-green-100/50 py-2 rounded-lg">
                Parabéns! Você atingiu a média necessária (70%+).
              </p>
            ) : (
              <p className="mt-6 text-red-700 font-medium bg-red-100/50 py-2 rounded-lg">
                Continue estudando! É necessário 70% para aprovação no CPA-20 oficial.
              </p>
            )}
          </div>

          <button
            onClick={() => setGameState(AppState.START)}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-5 px-8 rounded-2xl text-2xl transition-all active:scale-[0.98] shadow-lg"
          >
            Configurar Novo Simulado
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {gameState === AppState.START && renderStart()}
      {gameState === AppState.QUIZ && renderQuiz()}
      {gameState === AppState.RESULT && renderResult()}
    </div>
  );
};

export default App;