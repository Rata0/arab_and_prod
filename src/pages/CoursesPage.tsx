import { useNavigate } from 'react-router-dom';
import { BookOpen, Play, Star, LogOut, User, ChevronRight, Clock, Award, GraduationCap } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';

const courses = [
  {
    id: 'arabic-beginner',
    title: 'Арабский язык для начинающих',
    description: 'С нуля до разговорного уровня за 12 уроков. Изучите алфавит, базовые фразы и грамматику.',
    lessons: 12,
    duration: '5 недель',
    level: 'Начальный',
    image: '/assets/bg-desert.jpg',
    color: 'from-desert-orange to-amber-500',
    icon: BookOpen,
    path: '/dashboard',
    featured: true,
  },
  {
    id: 'arabic-intermediate',
    title: 'Арабский — средний уровень',
    description: 'Углубленная грамматика, расширение словарного запаса, разговорная практика.',
    lessons: 10,
    duration: '5 недель',
    level: 'Средний',
    image: '/assets/card-bg.jpg',
    color: 'from-emerald-500 to-teal-500',
    icon: GraduationCap,
    path: '#',
    featured: false,
    locked: true,
  },
  {
    id: 'arabic-advanced',
    title: 'Арабский — продвинутый',
    description: 'Сложные конструкции, диалекты, чтение классической литературы.',
    lessons: 8,
    duration: '5 недель',
    level: 'Продвинутый',
    image: '/assets/card-bg.jpg',
    color: 'from-purple-500 to-indigo-500',
    icon: Award,
    path: '#',
    featured: false,
    locked: true,
  },
];

export default function CoursesPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalXP, maxXP, badgeUnlocked } = useProgress();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-sand-cream">
      {/* Header */}
      <header className="bg-gradient-to-b from-desert-brown to-desert-dark px-4 sm:px-6 py-3 sm:py-4 shadow-desert">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-desert-orange rounded-full flex items-center justify-center">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="text-white font-bold text-sm sm:text-lg">ARAB AND PROUD</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* XP - hidden on small mobile */}
            <div className="hidden sm:flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5">
              <Star className="w-4 h-4 text-desert-gold" />
              <span className="text-desert-gold font-bold text-sm">{totalXP}</span>
              <span className="text-white/50 text-xs">/{maxXP} XP</span>
            </div>

            {/* Badge - hidden on mobile */}
            <div className="hidden sm:block">
              <img
                src="/assets/badge-wanderer.png"
                alt=""
                className={`w-8 h-8 sm:w-9 sm:h-9 object-contain ${badgeUnlocked ? '' : 'grayscale opacity-50'}`}
              />
            </div>

            {/* User */}
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur rounded-full pl-0.5 sm:pl-1 pr-2 sm:pr-3 py-0.5 sm:py-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-sand-warm rounded-full flex items-center justify-center">
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-desert-dark" />
              </div>
              <span className="text-white text-xs sm:text-sm font-medium hidden sm:inline">{user?.name}</span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-xs sm:text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Welcome */}
        <div className="mb-6 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-desert-dark mb-1 sm:mb-2">
            Привет, {user?.name || 'ученик'}! 👋
          </h1>
          <p className="text-desert-brown/70 text-sm sm:text-lg">
            Выберите курс, чтобы продолжить обучение
          </p>
        </div>

        {/* Progress Summary */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-desert-brown/10 p-3 sm:p-5 mb-6 sm:mb-8 flex items-center gap-3 sm:gap-6">
          <img
            src="/assets/abu-character.png"
            alt="Абу"
            className="w-12 h-auto sm:w-16 hidden sm:block"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-desert-dark text-sm sm:text-base mb-1">Ваш прогресс</h3>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-1 h-2.5 sm:h-3 bg-desert-brown/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-desert-orange to-desert-gold rounded-full transition-all duration-1000"
                  style={{ width: `${(totalXP / maxXP) * 100}%` }}
                />
              </div>
              <span className="text-xs sm:text-sm font-bold text-desert-dark flex-shrink-0">{totalXP}/{maxXP} XP</span>
            </div>
          </div>
          {badgeUnlocked && (
            <div className="hidden md:flex items-center gap-2 bg-desert-gold/10 rounded-xl px-4 py-2">
              <img src="/assets/badge-wanderer.png" alt="" className="w-10 h-10" />
              <div>
                <p className="text-xs text-desert-brown/60">Получен бейдж</p>
                <p className="text-sm font-bold text-desert-dark">Пустынный Странник</p>
              </div>
            </div>
          )}
        </div>

        {/* Courses Grid */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const Icon = course.icon;
            const isLocked = course.locked;

            return (
              <div
                key={course.id}
                className={`group relative bg-white rounded-2xl border-2 overflow-hidden transition-all duration-300 ${
                  isLocked
                    ? 'border-desert-brown/10 opacity-70'
                    : 'border-desert-brown/10 hover:border-desert-orange/30 hover:shadow-card hover:-translate-y-1 cursor-pointer'
                }`}
                onClick={() => !isLocked && navigate(course.path)}
              >
                {/* Course Image Banner */}
                <div className={`h-24 sm:h-32 bg-gradient-to-br ${course.color} relative overflow-hidden`}>
                  <img
                    src={course.image}
                    alt=""
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="w-8 h-8 sm:w-12 sm:h-12 text-white/80" />
                  </div>
                  {course.featured && (
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-white/90 text-desert-brown text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                      Популярный
                    </div>
                  )}
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="bg-white/90 rounded-full p-2 sm:p-3">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-desert-brown" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-bold text-desert-dark mb-1.5 sm:mb-2">
                    {course.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-desert-brown/60 mb-3 sm:mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-desert-brown/50 mb-3 sm:mb-4">
                    <div className="flex items-center gap-1">
                      <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{course.lessons} уроков</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Level badge + CTA */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-0.5 sm:py-1 rounded-full ${
                      course.level === 'Начальный'
                        ? 'bg-green-100 text-green-700'
                        : course.level === 'Средний'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {course.level}
                    </span>

                    {!isLocked ? (
                      <span className="flex items-center gap-1 text-desert-orange text-xs sm:text-sm font-medium group-hover:gap-2 transition-all">
                        Начать
                        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    ) : (
                      <span className="text-desert-brown/30 text-xs sm:text-sm">Скоро</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
