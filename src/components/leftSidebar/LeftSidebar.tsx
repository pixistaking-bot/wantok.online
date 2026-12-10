import React, { useState } from 'react';
import {
  UserCheck,
  Users,
  Store,
  Tv,
  Bookmark,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Flag,
  Radio,
  HeartHandshake,
  BarChart3,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { MainTab } from '../../types';

export const LeftSidebar: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, viewProfile, groups, setSelectedGroup } = useWantok();
  const [showMore, setShowMore] = useState(false);

  const mainLinks: { id: MainTab; label: string; icon: React.ElementType; color: string; badge?: string }[] = [
    { id: 'dashboard', label: 'Professional Dashboard', icon: BarChart3, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950/80', badge: 'Live' },
    { id: 'friends', label: 'Friends', icon: UserCheck, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' },
    { id: 'groups', label: 'Groups', icon: Users, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/60' },
    { id: 'marketplace', label: 'Marketplace', icon: Store, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { id: 'watch', label: 'Watch & Videos', icon: Tv, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/60' },
    { id: 'saved', label: 'Saved Posts', icon: Bookmark, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60' },
  ];

  const secondaryLinks = [
    { label: 'Memories', icon: Clock, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60' },
    { label: 'Wantok Events', icon: Calendar, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/60' },
    { label: 'Pages', icon: Flag, color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/60' },
    { label: 'Live Videos', icon: Radio, color: 'text-red-500 bg-red-50 dark:bg-red-950/60' },
    { label: 'Community Action', icon: HeartHandshake, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
  ];

  return (
    <aside className="w-72 xl:w-80 shrink-0 hidden lg:block sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-2 py-3 space-y-1 hover:overflow-y-auto">
      {/* User profile row */}
      <button
        onClick={() => viewProfile(currentUser)}
        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors text-left cursor-pointer group"
      >
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-9 h-9 rounded-full object-cover border-2 border-emerald-600"
        />
        <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
          {currentUser.name}
        </div>
      </button>

      {/* Main navigation list */}
      <div className="space-y-0.5">
        {mainLinks.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors text-left cursor-pointer ${
                isActive
                  ? 'bg-emerald-100/70 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 font-semibold'
                  : 'hover:bg-zinc-200/60 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200'
              }`}
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 flex items-center justify-between min-w-0">
                <span className="text-sm font-medium truncate">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white animate-pulse">
                    {item.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}

        {showMore && (
          <div className="space-y-0.5 pt-0.5">
            {secondaryLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors text-left cursor-pointer"
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Toggle see more */}
        <button
          onClick={() => setShowMore(!showMore)}
          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors text-left cursor-pointer text-sm font-medium"
        >
          <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0 text-zinc-600 dark:text-zinc-300">
            {showMore ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          <span>{showMore ? 'See less' : 'See more'}</span>
        </button>
      </div>

      <hr className="my-2 border-zinc-200 dark:border-zinc-800" />

      {/* Shortcuts */}
      <div className="px-2 pt-1 pb-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
          Your Shortcuts
        </h3>
        <div className="space-y-1">
          {groups.slice(0, 4).map(group => (
            <button
              key={group.id}
              onClick={() => {
                setSelectedGroup(group);
                setActiveTab('groups');
              }}
              className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors text-left group cursor-pointer"
            >
              <img
                src={group.coverPhoto}
                alt={group.name}
                className="w-8 h-8 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
              />
              <span className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                {group.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-3 pt-3 text-[11px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          <span className="hover:underline cursor-pointer">Privacy</span>
          <span>·</span>
          <span className="hover:underline cursor-pointer">Terms</span>
          <span>·</span>
          <span className="hover:underline cursor-pointer">Wantok Community Guidelines</span>
          <span>·</span>
          <span className="hover:underline cursor-pointer">Cookies</span>
        </div>
        <div className="mt-2 text-zinc-400 dark:text-zinc-600">
          Wantok © 2026 · Proudly Melanesian & Pacific
        </div>
      </div>
    </aside>
  );
};
