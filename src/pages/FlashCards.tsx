// FlashCards component
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Star, RotateCcw, LogOut } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import XPBar from '../components/XPBar';

const flashCards = [
  { id: 1, arabic: 'مرحبًا', transliteration: 'марḥабан', translation: 'Привет' },
  { id: 2, arabic: 'صباح الخير', transliteration: 'саба̄х ал-хайр', translation: 'Доброе утро' },
  { id: 3, arabic: 'مساء الخير', transliteration: 'маса̄\' ал-хайр', translation: 'Добрый вечер' },
  { id: 4, arabic: 'كيف حالك؟', transliteration: 'каиф һа̄лык', translation: 'Как дела?' },
  { id: 5, arabic: 'بخير، شكراً', transliteration: 'бихайр, шукран', translation: 'Хорошо, спасибо' },
  { id: 6, arabic: 'مع السلامة', transliteration: 'ма\'а ас-сала̄ма', translation: 'До свидания' },
];

function FlipCard({
  card,
  isFlipped,
  onFlip
}: {
  card: typeof flashCards[0];
  isFlipped: boolean;
  onFlip: () => void;
}) {
  return (
    <div
      className={`flip-card cursor-pointer h-36 sm:h-44 ${isFlipped ? 'flipped' : ''}`}
      onClick={onFlip}
    >
      <div className="flip-card-inner">
        {/* Front - Arabic */}
        <div
          className="flip-card-front rounded-xl shadow-card border-2 border-desert-brown/10 flex flex-col items-center justify-center p-3 sm:p-4"
          style={{
            backgroundImage: 'url(/assets/card-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <span className="font-arabic text-xl sm:text-3xl text-desert-dark mb-1 sm:mb-2">{card.arabic}</span>
          <span className="text-xs sm:text-sm text-desert-brown/60 italic">{card.transliteration}</span>
          <div className="mt-2 sm:mt-3 flex items-center gap-1 text-desert-brown/40 text-[10px] sm:text-xs">
            <RotateCcw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>Нажмите, чтобы перевернуть</span>
          </div>
        </div>

        {/* Back - Translation */}
        <div
          className="flip-card-back rounded-xl shadow-card border-2 border-desert-orange/30 flex flex-col items-center justify-center p-3 sm:p-4 bg-gradient-to-br from-sand-warm to-sand-cream"
        >
          <span className="text-lg sm:text-2xl font-bold text-desert-dark mb-1 sm:mb-2">{card.translation}</span>
          <span className="font-arabic text-sm sm:text-lg text-desert-brown/70">{card.arabic}</span>
          <span className="text-xs sm:text-sm text-desert-brown/50 italic mt-0.5 sm:mt-1">{card.transliteration}</span>
          <div className="mt-1.5 sm:mt-2 bg-green-100 text-green-700 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 rounded-full">
            Изучено!
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FlashCards() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { totalXP, maxXP, flipCard, cardsFlipped, badgeUnlocked } = useProgress();
  const allFlipped = cardsFlipped.every(f => f);
  const flippedCount = cardsFlipped.filter(f => f).length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-sand-cream pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-gradient-to-b from-desert-brown/90 to-transparent px-4 sm:px-6 py-3 sm:py-4">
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
        pageReward={allFlipped ? 0 : 5}
        badgeUnlocked={badgeUnlocked}
      />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Title */}
        <div className="text-center mb-4 sm:mb-8">
          <span className="inline-block bg-desert-orange/10 text-desert-orange text-xs sm:text-sm font-medium px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-2 sm:mb-3">
            Модуль 2
          </span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-desert-dark">
            Карточки слов
          </h1>
          <p className="text-desert-brown/60 mt-1 sm:mt-2 text-sm sm:text-base">
            Переверните все карточки, чтобы выучить слова
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4 sm:mb-6">
          <div className="flex gap-1 sm:gap-1.5">
            {cardsFlipped.map((flipped, i) => (
              <div
                key={i}
                className={`w-6 h-1.5 sm:w-8 sm:h-2 rounded-full transition-all duration-500 ${
                  flipped ? 'bg-desert-orange' : 'bg-desert-brown/15'
                }`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-desert-brown/60 ml-1 sm:ml-2">
            {flippedCount}/{flashCards.length}
          </span>
        </div>

        {/* Cards Grid - 1 col mobile, 2 col sm, 3 col md */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {flashCards.map((card, index) => (
            <div
              key={card.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <FlipCard
                card={card}
                isFlipped={cardsFlipped[index]}
                onFlip={() => flipCard(index)}
              />
            </div>
          ))}
        </div>

        {/* Reward Info */}
        <div className="bg-white rounded-xl p-3 sm:p-4 border border-desert-brown/10 mb-4 sm:mb-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                allFlipped ? 'bg-green-100' : 'bg-desert-orange/10'
              }`}>
                {allFlipped ? (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="currentColor" />
                ) : (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-desert-orange" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-desert-dark text-sm sm:text-base">
                  {allFlipped ? 'Награда получена!' : 'Награда за изучение'}
                </p>
                <p className="text-xs text-desert-brown/60 hidden sm:block">
                  {allFlipped
                    ? 'Вы получили +5 XP за переворот всех карточек'
                    : 'Переверните все карточки, чтобы получить +5 XP'
                  }
                </p>
              </div>
            </div>
            <span className={`text-base sm:text-lg font-bold flex-shrink-0 ${
              allFlipped ? 'text-green-600' : 'text-desert-orange'
            }`}>
              +5 XP
            </span>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/quest')}
            className="group inline-flex items-center gap-2 sm:gap-3 bg-desert-brown hover:bg-desert-dark text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-desert text-sm sm:text-base"
          >
            Продолжить
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </main>
    </div>
  );
}
