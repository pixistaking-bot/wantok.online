import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Heart,
  Send,
  ThumbsUp,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

export const StoryViewerModal: React.FC = () => {
  const {
    stories,
    activeStoryIndex,
    closeStoryViewer,
    openStoryViewer,
    currentUser,
    sendMessage,
  } = useWantok();

  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [reactedHeart, setReactedHeart] = useState(false);

  const duration = 5000; // 5 seconds per story
  const intervalTime = 50;

  useEffect(() => {
    if (activeStoryIndex === null) return;
    setProgress(0);
    setReactedHeart(false);
  }, [activeStoryIndex]);

  useEffect(() => {
    if (activeStoryIndex === null || isPaused) return;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          // Advance to next story if available
          if (activeStoryIndex < stories.length - 1) {
            openStoryViewer(activeStoryIndex + 1);
            return 0;
          } else {
            closeStoryViewer();
            return 100;
          }
        }
        return prev + (intervalTime / duration) * 100;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [activeStoryIndex, isPaused, stories.length]);

  if (activeStoryIndex === null) return null;
  const currentStory = stories[activeStoryIndex];
  if (!currentStory) return null;

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activeStoryIndex > 0) {
      openStoryViewer(activeStoryIndex - 1);
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activeStoryIndex < stories.length - 1) {
      openStoryViewer(activeStoryIndex + 1);
    } else {
      closeStoryViewer();
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    sendMessage(
      currentStory.author.id,
      `Replied to your story: "${replyText}"`
    );
    setReplyText('');
  };

  const handleSendReaction = () => {
    setReactedHeart(true);
    sendMessage(
      currentStory.author.id,
      `Reacted ❤️ to your story!`,
      true
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 select-none">
      {/* Top Controls */}
      <button
        onClick={closeStoryViewer}
        className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer transition-colors"
        title="Close story"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev / Next Story Arrows */}
      {activeStoryIndex > 0 && (
        <button
          onClick={handlePrev}
          className="hidden sm:flex absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-white items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      )}

      {activeStoryIndex < stories.length - 1 && (
        <button
          onClick={handleNext}
          className="hidden sm:flex absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-white items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      )}

      {/* Main Story Container */}
      <div
        className="relative w-full max-w-sm sm:max-w-md h-[85vh] sm:h-[88vh] rounded-3xl overflow-hidden shadow-2xl bg-zinc-950 flex flex-col justify-between"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Progress Bars */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center gap-1.5">
          {stories.map((s, idx) => {
            let fillPercent = 0;
            if (idx < activeStoryIndex) fillPercent = 100;
            else if (idx === activeStoryIndex) fillPercent = progress;

            return (
              <div
                key={s.id}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white transition-all duration-75"
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* Story Author Header */}
        <div className="absolute top-6 left-4 right-4 z-30 flex items-center justify-between text-white drop-shadow-md">
          <div className="flex items-center gap-2.5">
            <img
              src={currentStory.author.avatar}
              alt={currentStory.author.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-emerald-500 shadow-md"
            />
            <div>
              <h4 className="font-bold text-sm leading-tight text-white">
                {currentStory.author.name}
              </h4>
              <span className="text-[11px] text-white/80">{currentStory.timestamp}</span>
            </div>
          </div>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>

        {/* Story Media (Image) */}
        <div className="absolute inset-0 z-10">
          <img
            src={currentStory.mediaUrl}
            alt="Story content"
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay top and bottom */}
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80" />
        </div>

        {/* Tap areas for mobile navigation */}
        <div
          onClick={handlePrev}
          className="absolute inset-y-0 left-0 w-1/3 z-20 cursor-pointer"
        />
        <div
          onClick={handleNext}
          className="absolute inset-y-0 right-0 w-1/3 z-20 cursor-pointer"
        />

        {/* Caption */}
        {currentStory.textCaption && (
          <div className="relative z-30 px-6 py-4 mt-auto mb-16 text-center">
            <p className="text-white font-bold text-base sm:text-lg drop-shadow-lg leading-snug">
              {currentStory.textCaption}
            </p>
          </div>
        )}

        {/* Bottom Story Interaction Bar */}
        <div className="relative z-30 p-3 sm:p-4 bg-linear-to-t from-black/90 to-transparent flex items-center gap-2">
          <form onSubmit={handleSendReply} className="flex-1 flex items-center">
            <input
              type="text"
              placeholder={`Reply to ${currentStory.author.name.split(' ')[0]}...`}
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              className="w-full bg-white/20 backdrop-blur-md text-white placeholder-white/70 text-xs sm:text-sm px-4 py-2.5 rounded-full outline-hidden border border-white/20 focus:border-emerald-400"
            />
          </form>

          <button
            onClick={handleSendReaction}
            className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-125 ${
              reactedHeart ? 'text-red-500 scale-125' : 'text-white hover:text-red-400'
            }`}
          >
            <Heart className={`w-6 h-6 ${reactedHeart ? 'fill-red-500' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
