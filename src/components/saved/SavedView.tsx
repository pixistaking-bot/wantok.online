import React from 'react';
import { Bookmark, ArrowLeft } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { PostCard } from '../feed/PostCard';

export const SavedView: React.FC = () => {
  const { posts, setActiveTab } = useWantok();
  const savedPosts = posts.filter(p => p.isSaved);

  return (
    <div className="w-full max-w-2xl mx-auto py-6 px-3 sm:px-4">
      <div className="flex items-center gap-3 mb-6 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
          <Bookmark className="w-5 h-5 fill-amber-500" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">Saved Posts</h1>
          <p className="text-xs text-zinc-500">Only you can see the posts and links you have saved</p>
        </div>
      </div>

      {savedPosts.length > 0 ? (
        <div className="space-y-4">
          {savedPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center my-6 space-y-3">
          <Bookmark className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto" />
          <h3 className="font-bold text-base text-zinc-800 dark:text-zinc-200">No saved posts yet</h3>
          <p className="text-xs text-zinc-500 max-w-xs mx-auto">
            Save posts and media to easily find them later by clicking the three dots on any post.
          </p>
          <button
            onClick={() => setActiveTab('feed')}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
          >
            Go to News Feed
          </button>
        </div>
      )}
    </div>
  );
};
