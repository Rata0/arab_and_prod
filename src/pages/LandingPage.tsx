import { useNavigate } from 'react-router-dom';
import { LogIn, BookOpen, Award, Users, Globe } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/bg-desert.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-desert-dark/50 via-transparent to-desert-dark/70" />
      </div>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-desert-orange rounded-full flex items-center justify-center">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <span className="text-white font-bold text-sm sm:text-lg">ARAB AND PROUD</span>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-1.5 sm:gap-2 bg-white/20 hover:bg-white/30 backdrop-blur text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 hover:scale-105 text-xs sm:text-sm font-medium"
        >
          <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Войти</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100dvh-60px)] sm:min-h-[calc(100vh-80px)] px-4 sm:px-6 text-center">
        {/* Character Abu */}
        <div className="animate-float mb-4 sm:mb-6">
          <img
            src="/assets/abu-character.png"
            alt="Абу — ваш проводник в мир арабского языка"
            className="w-28 sm:w-36 md:w-44 h-auto drop-shadow-2xl"
          />
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg leading-tight">
          Курс арабского языка<br className="hidden sm:block" /><span className="sm:hidden"> </span>для начинающих
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-lg drop-shadow">
          С нуля до разговорного уровня за 12 уроков
        </p>

        {/* Features */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 mb-8 sm:mb-10 text-white/80 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>12 уроков</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Карточки слов</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Чат с куратором</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Бейджи и XP</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <button
            onClick={() => navigate('/login')}
            className="group relative bg-desert-orange hover:bg-desert-gold text-white font-semibold text-base sm:text-lg px-8 sm:px-10 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            <span className="flex items-center gap-2 sm:gap-3">
              Начать обучение
              <LogIn className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </button>
          <button
            onClick={() => navigate('/login')}
            className="text-white/80 hover:text-white font-medium text-xs sm:text-sm underline underline-offset-4 transition-colors"
          >
            Уже есть аккаунт? Войти
          </button>
        </div>

        {/* Bottom info */}
        <p className="mt-6 sm:mt-8 text-white/50 text-xs sm:text-sm">
          Первый урок бесплатно &middot; Геймификация &middot; Персональный куратор
        </p>
      </main>
    </div>
  );
}
