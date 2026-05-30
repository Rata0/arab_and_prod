import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Pause, Volume2, ArrowRight, Star, LogOut } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import XPBar from '../components/XPBar';

export default function VideoLesson() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { totalXP, maxXP, watchVideo, videoWatched, badgeUnlocked } = useProgress();

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      const pct = (current / duration) * 100;
      setProgress(pct);

      if (pct >= 80 && !videoWatched) {
        watchVideo();
      }
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (!videoWatched) {
      watchVideo();
    }
  };

  return (
    <div className="min-h-screen bg-sand-cream pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-gradient-to-b from-desert-brown/90 to-transparent px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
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
        pageReward={videoWatched ? 0 : 5}
        badgeUnlocked={badgeUnlocked}
      />

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Title */}
        <div className="text-center mb-4 sm:mb-8">
          <span className="inline-block bg-desert-orange/10 text-desert-orange text-xs sm:text-sm font-medium px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-2 sm:mb-3">
            Урок 1
          </span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-desert-dark">
            Приветствие
          </h1>
        </div>

        {/* Video Player */}
        <div className="relative bg-desert-dark rounded-xl sm:rounded-2xl overflow-hidden shadow-card mb-4 sm:mb-6 aspect-video">
          <video
            ref={videoRef}
            src="/assets/video-greeting.mp4"
            className="w-full h-full object-cover"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            playsInline
          />

          {/* Play Overlay */}
          {!isPlaying && progress < 95 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <button
                onClick={handlePlayPause}
                className="w-14 h-14 sm:w-20 sm:h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl"
              >
                <Play className="w-6 h-6 sm:w-8 sm:h-8 text-desert-brown ml-0.5" fill="currentColor" />
              </button>
            </div>
          )}

          {/* Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-4">
            <div className="mb-2 sm:mb-3">
              <div className="h-1 sm:h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-desert-orange rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={handlePlayPause}
                  className="text-white hover:text-desert-orange transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <Play className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" />
                  )}
                </button>
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70" />
              </div>
              <span className="text-white/70 text-xs sm:text-sm">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>

        {/* Reward Info */}
        <div className="bg-white rounded-xl p-3 sm:p-4 border border-desert-brown/10 mb-4 sm:mb-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                videoWatched ? 'bg-green-100' : 'bg-desert-orange/10'
              }`}>
                {videoWatched ? (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="currentColor" />
                ) : (
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-desert-orange" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-desert-dark text-sm sm:text-base">
                  {videoWatched ? 'Награда получена!' : 'Награда за просмотр'}
                </p>
                <p className="text-xs text-desert-brown/60 hidden sm:block">
                  {videoWatched
                    ? 'Вы получили +5 XP за просмотр видео'
                    : 'Досмотрите видео до конца, чтобы получить +5 XP'
                  }
                </p>
              </div>
            </div>
            <span className={`text-base sm:text-lg font-bold flex-shrink-0 ${
              videoWatched ? 'text-green-600' : 'text-desert-orange'
            }`}>
              +5 XP
            </span>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/cards')}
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
