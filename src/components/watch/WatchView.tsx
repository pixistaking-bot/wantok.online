import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Heart, MessageCircle, Share2, Eye, Flame, Compass, Bookmark } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

interface VideoItem {
  id: string;
  title: string;
  channelName: string;
  channelAvatar: string;
  duration: string;
  views: string;
  postedTime: string;
  thumbnail: string;
  videoUrl: string;
  likes: number;
  commentsCount: number;
  description: string;
}

const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: 'Diving the Ancient WW2 Shipwrecks in Madang Harbour 🤿🌊',
    channelName: 'Marcus Kove Expeditions',
    channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    duration: '4:20',
    views: '42.5K views',
    postedTime: '3 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1000&auto=format&fit=crop&q=80',
    videoUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1000&auto=format&fit=crop&q=80',
    likes: 3120,
    commentsCount: 245,
    description: 'Explore the vibrant coral gardens and historic wartime relics resting 25 meters beneath pristine Bismarck Sea waters.',
  },
  {
    id: 'v2',
    title: 'Traditional Mumu Feast Preparation in Eastern Highlands 🍲🌿',
    channelName: 'Melanesian Food & Culture',
    channelAvatar: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&auto=format&fit=crop&q=80',
    duration: '8:45',
    views: '68.9K views',
    postedTime: '5 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&auto=format&fit=crop&q=80',
    videoUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&auto=format&fit=crop&q=80',
    likes: 5410,
    commentsCount: 420,
    description: 'From heating the river stones to layering sweet potato, greens, and marinated pork with banana leaves for an authentic earthy roast.',
  },
  {
    id: 'v3',
    title: 'Rabaul Volcanoes: Witnessing Mount Tavurvur at Dawn 🌋🌤️',
    channelName: 'Pacific Island Journeys',
    channelAvatar: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&auto=format&fit=crop&q=80',
    duration: '6:12',
    views: '91.2K views',
    postedTime: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=1000&auto=format&fit=crop&q=80',
    videoUrl: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=1000&auto=format&fit=crop&q=80',
    likes: 7890,
    commentsCount: 610,
    description: 'Stunning 4K drone cinematography capturing the steam vents, black ash beaches, and emerald turquoise bays of East New Britain.',
  },
];

export const WatchView: React.FC = () => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedVideos(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-6 px-3 sm:px-4">
      {/* Watch Header Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            Wantok <span className="text-emerald-600 dark:text-emerald-400">Watch</span>
          </h1>
          <p className="text-xs text-zinc-500">Discover videos, live streams, and community stories</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold cursor-pointer shadow-xs">
            <Flame className="w-3.5 h-3.5" />
            <span>Trending</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium cursor-pointer hover:bg-zinc-200">
            <Compass className="w-3.5 h-3.5" />
            <span>Explore</span>
          </button>
        </div>
      </div>

      {/* Videos List */}
      <div className="space-y-6">
        {MOCK_VIDEOS.map(video => {
          const isLiked = likedVideos[video.id];
          const isPlaying = playingVideoId === video.id;

          return (
            <div
              key={video.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs"
            >
              {/* Channel Header */}
              <div className="p-3 sm:p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={video.channelAvatar}
                    alt={video.channelName}
                    className="w-10 h-10 rounded-full object-cover border border-emerald-600"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {video.channelName}
                    </h3>
                    <div className="text-xs text-zinc-500 flex items-center gap-1">
                      <span>{video.postedTime}</span>
                      <span>·</span>
                      <span>{video.views}</span>
                    </div>
                  </div>
                </div>

                <button className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors cursor-pointer">
                  Follow
                </button>
              </div>

              {/* Title & Description */}
              <div className="px-3 sm:px-4 pb-3">
                <h2 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                  {video.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                  {video.description}
                </p>
              </div>

              {/* Video Player Box */}
              <div
                className="relative aspect-video bg-black flex items-center justify-center cursor-pointer group"
                onClick={() => setPlayingVideoId(isPlaying ? null : video.id)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isPlaying ? 'opacity-90' : 'opacity-80 group-hover:opacity-95'
                  }`}
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-xs px-2 py-0.5 rounded-md">
                  {video.duration}
                </span>

                {isPlaying && (
                  <div className="absolute bottom-3 left-3 bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md animate-pulse">
                    Playing preview
                  </div>
                )}
              </div>

              {/* Video Engagement Buttons */}
              <div className="p-3 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
                <button
                  onClick={() => toggleLike(video.id)}
                  className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl transition-colors cursor-pointer text-xs sm:text-sm font-semibold ${
                    isLiked
                      ? 'text-red-500 bg-red-50 dark:bg-red-950/40'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
                  <span>{video.likes + (isLiked ? 1 : 0)}</span>
                </button>

                <button className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-xs sm:text-sm font-semibold">
                  <MessageCircle className="w-4 h-4" />
                  <span>{video.commentsCount} comments</span>
                </button>

                <button className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-xs sm:text-sm font-semibold">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
