import React, { useState } from 'react';
import { StoriesReel } from './StoriesReel';
import { CreatePostCard } from './CreatePostCard';
import { PostCard } from './PostCard';
import { useWantok } from '../../context/WantokContext';
import { Sparkles, Image, Flame, Users } from 'lucide-react';

export const Feed: React.FC = () => {
  const { posts, searchQuery } = useWantok();
  const [filter, setFilter] = useState<'all' | 'photos' | 'popular'>('all');

  // Filter posts based on search query and active tab filter
  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      !searchQuery ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.location && post.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (post.groupName && post.groupName.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (filter === 'photos') return post.images && post.images.length > 0;
    if (filter === 'popular') {
      const reactionsSum = Object.values(post.reactions).reduce((a, b) => a + b, 0);
      return reactionsSum > 100 || post.comments.length > 1;
    }
    return true;
  });

  return (
    <div className="w-full max-w-2xl mx-auto py-4 px-2 sm:px-0">
      {/* Stories Carousel */}
      <StoriesReel />

      {/* Post Composer */}
      <CreatePostCard />

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setFilter('all')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer shrink-0 ${
            filter === 'all'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>All Feeds</span>
        </button>

        <button
          onClick={() => setFilter('popular')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer shrink-0 ${
            filter === 'popular'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span>Top & Trending</span>
        </button>

        <button
          onClick={() => setFilter('photos')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer shrink-0 ${
            filter === 'photos'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750'
          }`}
        >
          <Image className="w-3.5 h-3.5 text-emerald-500" />
          <span>Photos & Visuals</span>
        </button>
      </div>

      {/* Feed Posts */}
      {filteredPosts.length > 0 ? (
        <div className="space-y-4">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center my-4">
          <p className="text-zinc-500 text-sm">No posts found matching &quot;{searchQuery}&quot;.</p>
        </div>
      )}
    </div>
  );
};
