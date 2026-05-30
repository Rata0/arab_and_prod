import { useEffect, useState } from 'react';

interface XPBarProps {
  currentXP: number;
  maxXP: number;
  pageReward: number;
  badgeUnlocked: boolean;
}

export default function XPBar({ currentXP, maxXP, pageReward, badgeUnlocked }: XPBarProps) {
  const [showReward, setShowReward] = useState(false);
  const progress = Math.min((currentXP / maxXP) * 100, 100);

  useEffect(() => {
    if (pageReward > 0) {
      const timer = setTimeout(() => setShowReward(true), 800);
      return () => clearTimeout(timer);
    }
  }, [pageReward]);

  return (
    <>
      {/* Desktop: vertical sidebar XP bar - hidden on mobile */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-3">
        {/* Badge at top */}
        <div className="relative">
          <img
            src="/assets/badge-wanderer.png"
            alt="Пустынный странник"
            className={`w-14 h-14 object-contain transition-all duration-500 ${
              badgeUnlocked ? 'grayscale-0 animate-badge-pop' : 'grayscale opacity-50'
            }`}
          />
          {badgeUnlocked && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        {/* XP Labels */}
        <div className="flex flex-col items-end gap-1 text-xs font-medium text-desert-dark mr-1">
          <span>+25</span>
          <span>+15</span>
          <span>+10</span>
          <span>+5</span>
          <span>0</span>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-14 h-72 bg-black/10 rounded-full border-2 border-desert-brown/40 overflow-hidden backdrop-blur-sm">
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-desert-gold to-desert-orange rounded-full transition-all duration-1000 ease-out"
            style={{ height: `${progress}%` }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 bg-desert-gold/30 blur-md transition-all duration-1000 ease-out"
            style={{ height: `${progress}%` }}
          />
          <div className="absolute inset-0 flex flex-col justify-between py-3 px-1">
            {[25, 15, 10, 5, 0].map((mark) => (
              <div key={mark} className="flex items-center gap-1">
                <div className="w-2 h-px bg-desert-brown/30" />
              </div>
            ))}
          </div>
        </div>

        {/* Current XP indicator */}
        <div className="text-center">
          <span className="text-sm font-bold text-desert-dark">{currentXP}</span>
          <span className="text-xs text-desert-brown/60">/{maxXP}</span>
        </div>

        {/* Page reward tooltip */}
        {showReward && pageReward > 0 && (
          <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-desert-brown text-white text-sm px-3 py-2 rounded-lg shadow-lg animate-fade-in-up whitespace-nowrap">
            <div className="flex items-center gap-1">
              <span className="text-desert-gold">+</span>
              <span className="font-bold">{pageReward} XP</span>
            </div>
            <div className="absolute right-0 top-1/2 translate-x-1 -translate-y-1/2 w-2 h-2 bg-desert-brown rotate-45" />
          </div>
        )}
      </div>

      {/* Mobile: horizontal bottom XP bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur border-t border-desert-brown/10 px-4 py-2.5">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          {/* Compact badge */}
          <div className="relative flex-shrink-0">
            <img
              src="/assets/badge-wanderer.png"
              alt=""
              className={`w-8 h-8 object-contain ${badgeUnlocked ? '' : 'grayscale opacity-40'}`}
            />
            {badgeUnlocked && (
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>

          {/* Progress */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-desert-dark">{currentXP}/{maxXP} XP</span>
              {showReward && pageReward > 0 && (
                <span className="text-xs font-bold text-desert-orange animate-fade-in-up">+{pageReward} XP</span>
              )}
            </div>
            <div className="h-2.5 bg-desert-brown/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-desert-gold to-desert-orange rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
