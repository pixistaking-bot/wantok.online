import React, { useState } from 'react';
import {
  Users,
  Plus,
  Compass,
  Check,
  Lock,
  Globe,
  Share2,
  ArrowLeft,
  Search,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { Group } from '../../types';
import { PostCard } from '../feed/PostCard';
import { CreatePostCard } from '../feed/CreatePostCard';

export const GroupsView: React.FC = () => {
  const {
    groups,
    toggleJoinGroup,
    setIsCreateGroupOpen,
    posts,
    selectedGroup,
    setSelectedGroup,
  } = useWantok();

  const [groupTab, setGroupTab] = useState<'all' | 'joined'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const displayGroups = groups.filter(g => {
    const matchesJoined = groupTab === 'all' || g.isJoined;
    const matchesSearch =
      !searchTerm ||
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesJoined && matchesSearch;
  });

  // Group Details View
  if (selectedGroup) {
    const groupPosts = posts.filter(p => p.groupId === selectedGroup.id);

    return (
      <div className="w-full max-w-4xl mx-auto py-4 px-3 sm:px-4">
        {/* Back Button */}
        <button
          onClick={() => setSelectedGroup(null)}
          className="flex items-center gap-2 mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Groups</span>
        </button>

        {/* Group Banner Card */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xs mb-6">
          <div className="h-48 sm:h-64 relative bg-zinc-200 dark:bg-zinc-800">
            <img
              src={selectedGroup.coverPhoto}
              alt={selectedGroup.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
                  {selectedGroup.name}
                </h1>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 mt-1 flex-wrap">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {selectedGroup.category}
                  </span>
                  <span>·</span>
                  <span>{selectedGroup.membersCount.toLocaleString()} members</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    {selectedGroup.isPrivate ? <Lock className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
                    {selectedGroup.isPrivate ? 'Private group' : 'Public group'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleJoinGroup(selectedGroup.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-all flex items-center gap-1.5 shadow-xs ${
                    selectedGroup.isJoined
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {selectedGroup.isJoined ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Joined</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Join Group</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-4 leading-relaxed max-w-2xl">
              {selectedGroup.description}
            </p>
          </div>
        </div>

        {/* Group Feed */}
        <div className="max-w-2xl mx-auto space-y-4">
          <CreatePostCard />
          {groupPosts.length > 0 ? (
            groupPosts.map(p => <PostCard key={p.id} post={p} />)
          ) : (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center text-zinc-500 text-sm">
              Be the first to post in {selectedGroup.name}!
            </div>
          )}
        </div>
      </div>
    );
  }

  // Groups Directory View
  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-3 sm:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
            Wantok <span className="text-emerald-600 dark:text-emerald-400">Groups</span>
          </h1>
          <p className="text-xs text-zinc-500">
            Find communities, share knowledge, and build together
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 min-w-[180px] md:w-60">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search groups..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            onClick={() => setIsCreateGroupOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs sm:text-sm font-bold shadow-md cursor-pointer transition-all hover:scale-105 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Group</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setGroupTab('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            groupTab === 'all'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Discover Groups ({groups.length})</span>
        </button>

        <button
          onClick={() => setGroupTab('joined')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            groupTab === 'joined'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Your Groups ({groups.filter(g => g.isJoined).length})</span>
        </button>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayGroups.map(group => (
          <div
            key={group.id}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col group cursor-pointer"
            onClick={() => setSelectedGroup(group)}
          >
            <div className="h-36 overflow-hidden relative bg-zinc-200 dark:bg-zinc-800">
              <img
                src={group.coverPhoto}
                alt={group.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-xs text-white text-[11px] font-semibold px-2 py-0.5 rounded-full">
                {group.category}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {group.name}
                </h3>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {group.membersCount.toLocaleString()} members
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2">
                  {group.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <button
                  onClick={e => {
                    e.stopPropagation();
                    toggleJoinGroup(group.id);
                  }}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    group.isJoined
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                  }`}
                >
                  {group.isJoined ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Joined</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Join Group</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
