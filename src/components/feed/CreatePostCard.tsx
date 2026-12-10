import React from 'react';
import { Video, Image, Smile } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

export const CreatePostCard: React.FC = () => {
  const { currentUser, setIsCreatePostOpen, viewProfile } = useWantok();
  const firstName = currentUser.name.split(' ')[0];

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 sm:p-4 shadow-xs mb-4 transition-colors">
      <div className="flex items-center gap-3">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          onClick={() => viewProfile(currentUser)}
          className="w-10 h-10 rounded-full object-cover border-2 border-emerald-600 cursor-pointer shrink-0 hover:opacity-90 transition-opacity"
        />
        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="flex-1 bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700/80 text-zinc-500 dark:text-zinc-400 text-left px-4 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
        >
          What&apos;s on your mind, {firstName}?
        </button>
      </div>

      <hr className="my-3 border-zinc-100 dark:border-zinc-800" />

      <div className="flex items-center justify-around -mx-1">
        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-2 sm:px-4 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium text-xs sm:text-sm cursor-pointer transition-colors flex-1"
        >
          <Video className="w-5 h-5 text-rose-500" />
          <span>Live video</span>
        </button>

        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-2 sm:px-4 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium text-xs sm:text-sm cursor-pointer transition-colors flex-1"
        >
          <Image className="w-5 h-5 text-emerald-500" />
          <span>Photo/video</span>
        </button>

        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-2 sm:px-4 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium text-xs sm:text-sm cursor-pointer transition-colors flex-1"
        >
          <Smile className="w-5 h-5 text-amber-500" />
          <span>Feeling/activity</span>
        </button>
      </div>
    </div>
  );
};
