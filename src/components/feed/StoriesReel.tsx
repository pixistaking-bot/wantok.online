import React, { useRef } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

export const StoriesReel: React.FC = () => {
  const { currentUser, stories, openStoryViewer, setIsCreateStoryOpen } = useWantok();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative mb-4 group/carousel">
      {/* Scroll Left Button */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-zinc-800 shadow-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer opacity-0 group-hover/carousel:opacity-100 transition-opacity"
        title="Previous stories"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Stories Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth py-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* CREATE STORY CARD */}
        <div
          onClick={() => setIsCreateStoryOpen(true)}
          className="relative w-28 sm:w-32 h-48 sm:h-52 rounded-2xl overflow-hidden bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-xs hover:shadow-md cursor-pointer shrink-0 transition-transform duration-200 hover:-translate-y-0.5 flex flex-col group"
        >
          <div className="h-32 sm:h-36 overflow-hidden bg-zinc-200 dark:bg-zinc-700">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative flex-1 bg-white dark:bg-zinc-800 flex flex-col items-center justify-end pb-2">
            <div className="absolute -top-4 w-9 h-9 rounded-full bg-emerald-600 border-4 border-white dark:border-zinc-800 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 text-center px-1">
              Create Story
            </span>
          </div>
        </div>

        {/* ACTIVE STORIES */}
        {stories.map((story, index) => (
          <div
            key={story.id}
            onClick={() => openStoryViewer(index)}
            className="relative w-28 sm:w-32 h-48 sm:h-52 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg cursor-pointer shrink-0 transition-all duration-200 hover:-translate-y-1 group"
          >
            {/* Background Story Media */}
            <img
              src={story.mediaUrl}
              alt={story.author.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/80" />

            {/* Author Avatar with Wantok Green Ring */}
            <div className="absolute top-2.5 left-2.5 z-10">
              <div
                className={`w-9 h-9 rounded-full p-0.5 ${
                  story.viewed ? 'bg-zinc-400' : 'bg-emerald-500 ring-2 ring-emerald-400'
                }`}
              >
                <img
                  src={story.author.avatar}
                  alt={story.author.name}
                  className="w-full h-full rounded-full object-cover border-2 border-white dark:border-zinc-900"
                />
              </div>
            </div>

            {/* Author Name */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10">
              <p className="text-xs font-bold text-white leading-tight drop-shadow-md truncate">
                {story.author.name}
              </p>
              <span className="text-[10px] text-white/80">{story.timestamp}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Right Button */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-zinc-800 shadow-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer opacity-0 group-hover/carousel:opacity-100 transition-opacity"
        title="Next stories"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
