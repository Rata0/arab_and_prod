import { useNavigate } from 'react-router-dom';
import { Play, RotateCcw, Puzzle, MessageCircle, ArrowRight, Lock, CheckCircle, ChevronLeft, LogOut } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';

const modules = [
  {
    id: 'video',
    title: 'Урок 1. Приветствие',
    description: 'Посмотрите видео и изучите базовые фразы',
    icon: Play,
    path: '/lesson',
    color: 'from-orange-400 to-amber-500',
    bgColor: 'bg-orange-50',
    locked: false,
  },
  {
    id: 'cards',
    title: 'Модуль 2. Карточки слов',
    description: 'Переверните карточки и выучите слова',
    icon: RotateCcw,
    path: '/cards',
    color: 'from-amber-400 to-yellow-500',
    bgColor: 'bg-amber-50',
    locked: false,
  },
  {
    id: 'quest',
    title: 'Модуль 3. Практика',
    description: 'Сопоставьте аудио с переводом',
    icon: Puzzle,
    path: '/quest',
    color: 'from-yellow-500 to-amber-600',
    bgColor: 'bg-yellow-50',
    locked: false,
  },
  {
    id: 'chat',
    title: 'Чат с куратором',
    description: 'Поговорите с преподавателем',
    icon: MessageCircle,
    path: '/chat',
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-50',
    locked: false,
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { totalXP, maxXP, badgeUnlocked, videoWatched, questCompleted } = useProgress();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getModuleStatus = (moduleId: string) => {
    switch (moduleId) {
      case 'video': return videoWatched ? 'completed' : 'available';
      case 'quest': return questCompleted ? 'completed' : 'available';
      default: return 'available';
    }
  };

  return (
    <div className="min-h-screen bg-sand-cream pb-16 md:pb-0">
      {/* Header */}
      <header className="bg-gradient-to-b from-desert-brown/90 to-transparent px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm">К курсам</span>
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-white/20 backdrop-blur rounded-full px-3 sm:px-4 py-1 sm:py-1.5 flex items-center gap-1.5 sm:gap-2">
              <span className="text-desert-gold font-bold text-xs sm:text-sm">{totalXP}</span>
              <span className="text-white/60 text-[10px] sm:text-xs">/{maxXP} XP</span>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <img
                src="/assets/badge-wanderer.png"
                alt=""
                className={`w-5 h-5 sm:w-7 sm:h-7 object-contain ${badgeUnlocked ? '' : 'grayscale opacity-50'}`}
              />
            </div>
            <button
              onClick={handleLogout}
              className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-colors"
              title="Выйти"
            >
              <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Greeting */}
        <div className="mb-6 sm:mb-10 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-desert-dark mb-1.5 sm:mb-2">
            Урок 1. Приветствие
          </h1>
          <p className="text-desert-brown/70 text-sm sm:text-base">
            Выберите модуль, чтобы продолжить обучение
          </p>
        </div>

        {/* Modules Grid - 1 col mobile, 2 col tablet+ */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          {modules.map((module) => {
            const Icon = module.icon;
            const status = getModuleStatus(module.id);
            const isLocked = module.locked;

            return (
              <button
                key={module.id}
                onClick={() => !isLocked && navigate(module.path)}
                disabled={isLocked}
                className={`group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 text-left ${
                  isLocked
                    ? 'border-desert-brown/10 bg-gray-100/50 cursor-not-allowed opacity-60'
                    : 'border-desert-brown/15 bg-white hover:border-desert-orange/40 hover:shadow-card hover:-translate-y-1'
                }`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  {/* Icon */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center flex-shrink-0`}>
                    {isLocked ? (
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    ) : status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    ) : (
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-desert-dark text-sm sm:text-base mb-0.5 sm:mb-1">
                      {module.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-desert-brown/60">
                      {module.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  {!isLocked && (
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-desert-brown/30 group-hover:text-desert-orange group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  )}
                </div>

                {/* Status Badge */}
                {status === 'completed' && (
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-green-100 text-green-700 text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-medium">
                    Пройдено
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Character hint */}
        <div className="mt-6 sm:mt-10 flex items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-white/60 rounded-xl sm:rounded-2xl border border-desert-brown/10">
          <img
            src="/assets/abu-character.png"
            alt="Абу"
            className="w-12 sm:w-16 h-auto flex-shrink-0"
          />
          <div>
            <p className="text-desert-dark font-medium text-sm sm:text-base">
              {totalXP === 0 
                ? 'Начните с видеоурока, чтобы получить первые 5 XP!'
                : totalXP < maxXP
                ? `Отлично! У вас уже ${totalXP} XP. Продолжайте!`
                : 'Поздравляю! Вы получили бейдж "Пустынный Странник"!'
              }
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
