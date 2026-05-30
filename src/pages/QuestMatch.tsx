import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Star, CheckCircle, XCircle, Mic, LogOut } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import XPBar from '../components/XPBar';

interface Connection {
  voiceIndex: number;
  textIndex: number;
}

const voiceMessages = [
  { id: 0, duration: '00:03' },
  { id: 1, duration: '00:04' },
  { id: 2, duration: '00:02' },
];

const textPhrases = [
  { id: 0, text: 'Привет!' },
  { id: 1, text: 'Доброе утро!' },
  { id: 2, text: 'Как дела?' },
];

const correctAnswers: Record<number, number> = {
  0: 0,
  1: 1,
  2: 2,
};

export default function QuestMatch() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { totalXP, maxXP, completeQuest, questCompleted, badgeUnlocked } = useProgress();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const [selectedVoice, setSelectedVoice] = useState<number | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [checked, setChecked] = useState(false);
  const [showBadgePopup, setShowBadgePopup] = useState(false);

  const voiceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  const getElementCenter = useCallback((el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return { x: 0, y: 0 };
    return {
      x: rect.left + rect.width / 2 - svgRect.left,
      y: rect.top + rect.height / 2 - svgRect.top,
    };
  }, []);

  const handleVoiceClick = (index: number) => {
    if (checked) return;
    setConnections(prev => prev.filter(c => c.voiceIndex !== index));
    setSelectedVoice(index);
  };

  const handleTextClick = (index: number) => {
    if (checked || selectedVoice === null) return;
    setConnections(prev => prev.filter(c => c.textIndex !== index));
    setConnections(prev => [...prev, { voiceIndex: selectedVoice, textIndex: index }]);
    setSelectedVoice(null);
  };

  const handleCheck = () => {
    setChecked(true);
    const allCorrect = connections.every(
      c => correctAnswers[c.voiceIndex] === c.textIndex
    ) && connections.length === 3;

    if (allCorrect && !questCompleted) {
      completeQuest();
      setTimeout(() => {
        setShowBadgePopup(true);
      }, 800);
    }
  };

  const handleRetry = () => {
    setConnections([]);
    setSelectedVoice(null);
    setChecked(false);
  };

  const isCorrect = (connection: Connection) =>
    correctAnswers[connection.voiceIndex] === connection.textIndex;

  const getConnectionColor = (connection: Connection) => {
    if (!checked) return '#8B4513';
    return isCorrect(connection) ? '#4CAF50' : '#F44336';
  };

  return (
    <div className="min-h-screen bg-sand-cream relative pb-20 md:pb-0">
      {/* SVG Lines Overlay */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        style={{ minHeight: '100vh' }}
      >
        {connections.map((conn, i) => {
          const voiceEl = voiceRefs.current[conn.voiceIndex];
          const textEl = textRefs.current[conn.textIndex];
          if (!voiceEl || !textEl) return null;

          const start = getElementCenter(voiceEl);
          const end = getElementCenter(textEl);

          return (
            <line
              key={i}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke={getConnectionColor(conn)}
              strokeWidth="3"
              strokeDasharray={checked && !isCorrect(conn) ? "8 4" : "none"}
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      {/* Header */}
      <header className="bg-gradient-to-b from-desert-brown/90 to-transparent px-4 sm:px-6 py-3 sm:py-4 relative z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm">к содержанию урока</span>
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-white/20 backdrop-blur rounded-full px-3 sm:px-4 py-1 sm:py-1.5 flex items-center gap-1.5 sm:gap-2">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-desert-gold" />
              <span className="text-white font-medium text-xs sm:text-sm">{totalXP} XP</span>
            </div>
            <button
              onClick={handleLogout}
              className="w-8 h-8 sm:w-9 sm:h-9 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-colors"
              title="Выйти"
            >
              <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* XP Bar */}
      <XPBar
        currentXP={totalXP}
        maxXP={maxXP}
        pageReward={questCompleted ? 0 : 15}
        badgeUnlocked={badgeUnlocked}
      />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 relative z-10">
        {/* Title */}
        <div className="text-center mb-4 sm:mb-8">
          <span className="inline-block bg-desert-orange/10 text-desert-orange text-xs sm:text-sm font-medium px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-2 sm:mb-3">
            Модуль 3
          </span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-desert-dark">
            Практика
          </h1>
          <p className="text-desert-brown/60 mt-1 sm:mt-2 text-sm sm:text-base">
            Соедините голосовое сообщение с правильным переводом
          </p>
        </div>

        {/* Matching Area */}
        <div className="flex items-stretch justify-center gap-4 sm:gap-8 md:gap-16 mb-6 sm:mb-8">
          {/* Voice Messages */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-desert-brown/60 text-center mb-1 sm:mb-2 font-medium">Голосовые</p>
            {voiceMessages.map((voice, index) => {
              const isSelected = selectedVoice === index;
              const isConnected = connections.some(c => c.voiceIndex === index);

              return (
                <div
                  key={voice.id}
                  ref={el => { voiceRefs.current[index] = el; }}
                  onClick={() => handleVoiceClick(index)}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    isSelected ? 'scale-105' : ''
                  } ${checked ? 'pointer-events-none' : ''}`}
                >
                  <div className={`bg-green-500 rounded-2xl rounded-bl-sm px-4 sm:px-5 py-3 sm:py-3.5 shadow-md min-w-[140px] sm:min-w-[180px] transition-all duration-300 ${
                    isSelected ? 'ring-4 ring-desert-orange/40' : ''
                  } ${isConnected && checked ? (
                    connections.find(c => c.voiceIndex === index) &&
                    isCorrect(connections.find(c => c.voiceIndex === index)!)
                      ? 'ring-2 ring-green-500'
                      : 'ring-2 ring-red-500'
                  ) : ''}`}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4].map(bar => (
                          <div
                            key={bar}
                            className="w-0.5 bg-white/80 rounded-full"
                            style={{
                              height: `${Math.random() * 16 + 8}px`,
                              animation: `wave ${0.5 + Math.random() * 0.5}s ease-in-out infinite alternate`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-white text-xs sm:text-sm font-medium">{voice.duration}</span>
                      <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70 ml-auto" />
                    </div>
                  </div>
                  {isConnected && checked && (
                    <div className="absolute -right-6 sm:-right-8 top-1/2 -translate-y-1/2">
                      {isCorrect(connections.find(c => c.voiceIndex === index)!) ? (
                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Text Phrases */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-desert-brown/60 text-center mb-1 sm:mb-2 font-medium">Перевод</p>
            {textPhrases.map((phrase, index) => {
              const connectedVoice = connections.find(c => c.textIndex === index);
              const isConnected = !!connectedVoice;

              return (
                <div
                  key={phrase.id}
                  ref={el => { textRefs.current[index] = el; }}
                  onClick={() => handleTextClick(index)}
                  className={`cursor-pointer transition-all duration-300 ${
                    checked ? 'pointer-events-none' : 'hover:scale-105'
                  }`}
                >
                  <div className={`bg-white border-2 rounded-2xl rounded-br-sm px-4 sm:px-5 py-3 sm:py-3.5 shadow-md min-w-[140px] sm:min-w-[180px] text-center transition-all duration-300 ${
                    isConnected && !checked ? 'border-desert-orange' : 'border-desert-brown/15'
                  } ${isConnected && checked ? (
                    isCorrect(connectedVoice) ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
                  ) : ''} ${selectedVoice !== null && !checked ? 'hover:border-desert-orange/50' : ''}`}>
                    <span className="text-desert-dark font-medium text-sm sm:text-base">{phrase.text}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status / Action */}
        <div className="text-center mb-4 sm:mb-6">
          {selectedVoice !== null && !checked && (
            <p className="text-desert-orange text-xs sm:text-sm animate-fade-in-up">
              Теперь выберите соответствующий перевод
            </p>
          )}
          {connections.length === 3 && !checked && (
            <p className="text-green-600 text-xs sm:text-sm animate-fade-in-up">
              Все пары соединены! Нажмите &quot;Проверить&quot;
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          {!checked ? (
            <button
              onClick={handleCheck}
              disabled={connections.length < 3}
              className={`inline-flex items-center gap-2 sm:gap-3 font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all duration-300 text-sm sm:text-base ${
                connections.length === 3
                  ? 'bg-desert-brown hover:bg-desert-dark text-white hover:scale-105 hover:shadow-desert'
                  : 'bg-desert-brown/30 text-white/50 cursor-not-allowed'
              }`}
            >
              Проверить
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          ) : (
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              {!connections.every(c => isCorrect(c)) && (
                <button
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 bg-desert-orange/10 text-desert-orange hover:bg-desert-orange/20 font-medium px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 text-sm sm:text-base"
                >
                  Исправить
                  <XCircle className="w-4 h-4" />
                </button>
              )}
              {connections.every(c => isCorrect(c)) && (
                <button
                  onClick={() => navigate('/chat')}
                  className="group inline-flex items-center gap-2 sm:gap-3 bg-desert-brown hover:bg-desert-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-desert text-sm sm:text-base"
                >
                  Продолжить
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Reward Info */}
        <div className="bg-white rounded-xl p-3 sm:p-4 border border-desert-brown/10 mt-6 sm:mt-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                questCompleted ? 'bg-green-100' : 'bg-desert-orange/10'
              }`}>
                {questCompleted ? (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="currentColor" />
                ) : (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-desert-orange" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-desert-dark text-sm sm:text-base">
                  {questCompleted ? 'Награда получена!' : 'Награда за задание'}
                </p>
                <p className="text-xs text-desert-brown/60 hidden sm:block">
                  {questCompleted
                    ? 'Вы получили +15 XP и бейдж "Пустынный Странник"!'
                    : 'Выполните задание правильно, чтобы получить +15 XP'
                  }
                </p>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <span className={`text-base sm:text-lg font-bold block ${
                questCompleted ? 'text-green-600' : 'text-desert-orange'
              }`}>
                +15 XP
              </span>
              <span className="text-[10px] sm:text-xs text-desert-brown/50">+ бейдж</span>
            </div>
          </div>
        </div>
      </main>

      {/* Badge Popup */}
      {showBadgePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in-up px-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-sm mx-auto text-center shadow-2xl">
            <div className="mb-3 sm:mb-4">
              <img
                src="/assets/badge-wanderer.png"
                alt="Пустынный странник"
                className="w-16 h-16 sm:w-24 sm:h-24 mx-auto animate-badge-pop"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-desert-dark mb-2">
              Урок пройден!
            </h2>
            <p className="text-desert-brown/70 mb-4 sm:mb-6 text-sm sm:text-base">
              Вы получили бейдж &quot;Пустынный Странник&quot;!
            </p>
            <button
              onClick={() => {
                setShowBadgePopup(false);
                navigate('/chat');
              }}
              className="bg-desert-brown hover:bg-desert-dark text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Отлично!
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes wave {
          0% { height: 8px; }
          100% { height: 20px; }
        }
      `}</style>
    </div>
  );
}
