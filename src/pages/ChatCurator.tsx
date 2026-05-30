import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mic, Send, Phone, Video, MoreVertical, CheckCheck, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const messages = [
  {
    id: 1,
    type: 'student',
    kind: 'voice',
    content: 'Голосовое сообщение',
    duration: '00:05',
    time: '14:32',
  },
  {
    id: 2,
    type: 'curator',
    kind: 'text',
    content: 'Отлично! Ты правильно произнёс \'марḥабан\'! Продолжай в том же духе. Давай теперь попробуем \'сабах ал-хайр\' — доброе утро.',
    time: '14:35',
  },
  {
    id: 3,
    type: 'student',
    kind: 'voice',
    content: 'Голосовое сообщение',
    duration: '00:04',
    time: '14:38',
  },
  {
    id: 4,
    type: 'curator',
    kind: 'text',
    content: 'Супер! У тебя отличное произношение. Ты уже можешь поприветствовать любого арабоязычного человека!',
    time: '14:40',
  },
];

export default function ChatCurator() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-[100dvh] bg-[#E5DDD5] flex flex-col">
      {/* Chat Header */}
      <header className="bg-desert-brown px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-md z-10">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-white/90 hover:text-white transition-colors p-1"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-sand-warm rounded-full flex items-center justify-center overflow-hidden border-2 border-white/20 flex-shrink-0">
          <img
            src="/assets/abu-character.png"
            alt="Куратор"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h2 className="text-white font-semibold text-xs sm:text-sm truncate">Куратор Амина</h2>
          <p className="text-white/60 text-[10px] sm:text-xs">онлайн</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="text-white/80 hover:text-white transition-colors hidden sm:block">
            <Phone className="w-5 h-5" />
          </button>
          <button className="text-white/80 hover:text-white transition-colors hidden sm:block">
            <Video className="w-5 h-5" />
          </button>
          <button className="text-white/80 hover:text-white transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="text-white/60 hover:text-white transition-colors"
            title="Выйти"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3 sm:py-4 space-y-3 sm:space-y-4">
        {/* Date separator */}
        <div className="text-center">
          <span className="bg-black/10 text-desert-brown/60 text-[10px] sm:text-xs px-3 py-1 rounded-full">
            Сегодня
          </span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.type === 'student' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] sm:max-w-[80%] ${msg.type === 'student' ? 'items-end' : 'items-start'}`}>
              {/* Message bubble */}
              <div
                className={`rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 ${
                  msg.type === 'student'
                    ? 'bg-[#DCF8C6] rounded-br-sm'
                    : 'bg-white rounded-bl-sm shadow-sm'
                }`}
              >
                {msg.kind === 'voice' ? (
                  <div className="flex items-center gap-2 sm:gap-3 min-w-[140px] sm:min-w-[180px]">
                    <button className="w-8 h-8 sm:w-10 sm:h-10 bg-desert-brown rounded-full flex items-center justify-center flex-shrink-0 hover:bg-desert-dark transition-colors">
                      <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    </button>
                    <div className="flex-1">
                      <div className="flex items-end gap-0.5 h-5 sm:h-6">
                        {[12, 18, 10, 22, 14, 20, 8, 16].map((h, i) => (
                          <div
                            key={i}
                            className="w-0.5 bg-desert-brown/60 rounded-full"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-desert-brown/60 text-[10px] sm:text-xs">{msg.duration}</span>
                  </div>
                ) : (
                  <p className="text-desert-dark text-xs sm:text-sm leading-relaxed">{msg.content}</p>
                )}
              </div>

              {/* Time & Status */}
              <div className={`flex items-center gap-1 mt-1 ${
                msg.type === 'student' ? 'justify-end' : 'justify-start'
              }`}>
                <span className="text-desert-brown/40 text-[10px] sm:text-xs">{msg.time}</span>
                {msg.type === 'student' && (
                  <CheckCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-500" />
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        <div className="flex justify-start">
          <div className="bg-white rounded-2xl rounded-bl-sm px-3 sm:px-4 py-2.5 sm:py-3 shadow-sm">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-desert-brown/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-desert-brown/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-desert-brown/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-[#F0F0F0] px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 border-t border-black/5">
        <button className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-desert-brown/60 hover:text-desert-brown transition-colors">
          <Mic className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="flex-1 bg-white rounded-full px-3 sm:px-4 py-2 sm:py-2.5 flex items-center">
          <input
            type="text"
            placeholder="Написать сообщение..."
            className="flex-1 bg-transparent text-xs sm:text-sm text-desert-dark placeholder:text-desert-brown/40 outline-none"
          />
        </div>

        <button className="w-9 h-9 sm:w-10 sm:h-10 bg-desert-brown rounded-full flex items-center justify-center hover:bg-desert-dark transition-colors">
          <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
