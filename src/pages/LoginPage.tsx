import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, BookOpen, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      if (!form.email || !form.password) {
        setError('Заполните все поля');
        return;
      }
      const success = login(form.email, form.password);
      if (success) {
        navigate('/courses');
      } else {
        setError('Неверный email или пароль');
      }
    } else {
      if (!form.name || !form.email || !form.password) {
        setError('Заполните все поля');
        return;
      }
      if (form.password.length < 6) {
        setError('Пароль должен быть не менее 6 символов');
        return;
      }
      const success = register(form.name, form.email, form.password);
      if (success) {
        navigate('/courses');
      } else {
        setError('Пользователь с таким email уже существует');
      }
    }
  };

  const fillDemo = () => {
    setForm({ name: 'Демо', email: 'demo@abu.com', password: 'demo123' });
    setError('');
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-start sm:items-center justify-center py-4 sm:py-0">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/bg-desert.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-desert-dark/60 via-desert-dark/40 to-desert-dark/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md mx-3 sm:mx-4">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 sm:mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">На главную</span>
        </button>

        {/* Card */}
        <div className="bg-white/95 backdrop-blur rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with character */}
          <div className="bg-gradient-to-br from-desert-brown to-desert-dark px-4 sm:px-6 py-4 sm:py-6 text-center relative">
            <img
              src="/assets/abu-character.png"
              alt="Абу"
              className="w-14 sm:w-20 h-auto mx-auto mb-2 sm:mb-3 drop-shadow-lg"
            />
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {mode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}
            </h1>
            <p className="text-white/70 text-xs sm:text-sm mt-1">
              {mode === 'login' ? 'С возвращением!' : 'Начните изучать арабский!'}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-desert-brown/10">
            <button
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                mode === 'login'
                  ? 'text-desert-brown border-b-2 border-desert-brown'
                  : 'text-desert-brown/40 hover:text-desert-brown/60'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Вход
            </button>
            <button
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                mode === 'register'
                  ? 'text-desert-brown border-b-2 border-desert-brown'
                  : 'text-desert-brown/40 hover:text-desert-brown/60'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Регистрация
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3 sm:space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm px-4 py-2 rounded-xl animate-fade-in-up">
                {error}
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="block text-xs sm:text-sm font-medium text-desert-dark mb-1">
                  Имя
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ваше имя"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-desert-brown/15 bg-sand-cream/50 text-desert-dark text-sm placeholder:text-desert-brown/40 focus:outline-none focus:ring-2 focus:ring-desert-orange/40 focus:border-desert-orange transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs sm:text-sm font-medium text-desert-dark mb-1">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-desert-brown/15 bg-sand-cream/50 text-desert-dark text-sm placeholder:text-desert-brown/40 focus:outline-none focus:ring-2 focus:ring-desert-orange/40 focus:border-desert-orange transition-all"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-desert-dark mb-1">
                Пароль
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="******"
                  className="w-full px-4 py-2.5 sm:py-3 pr-12 rounded-xl border border-desert-brown/15 bg-sand-cream/50 text-desert-dark text-sm placeholder:text-desert-brown/40 focus:outline-none focus:ring-2 focus:ring-desert-orange/40 focus:border-desert-orange transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-desert-brown/40 hover:text-desert-brown transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-desert-brown hover:bg-desert-dark text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-desert flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              {mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  Войти
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Создать аккаунт
                </>
              )}
            </button>
          </form>

          {/* Demo hint */}
          <div className="px-4 sm:px-6 pb-4 sm:pb-6">
            <button
              onClick={fillDemo}
              className="w-full flex items-center justify-center gap-2 py-2 sm:py-2.5 border border-dashed border-desert-brown/20 rounded-xl text-desert-brown/50 hover:text-desert-brown hover:border-desert-brown/40 transition-all text-xs sm:text-sm"
            >
              <BookOpen className="w-4 h-4" />
              Использовать демо-аккаунт
            </button>
            <p className="text-center text-desert-brown/30 text-xs mt-2">
              demo@abu.com / demo123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
