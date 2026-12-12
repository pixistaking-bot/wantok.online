import React, { useState } from 'react';
import {
  Camera,
  Edit,
  Plus,
  MessageCircle,
  UserCheck,
  UserPlus,
  Briefcase,
  GraduationCap,
  Home,
  MapPin,
  Heart,
  Clock,
  MoreHorizontal,
  Image as ImageIcon,
  BarChart3,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { PostCard } from '../feed/PostCard';
import { CreatePostCard } from '../feed/CreatePostCard';

export const ProfileView: React.FC = () => {
  const {
    selectedProfile,
    currentUser,
    posts,
    users,
    openChat,
    viewProfile,
    setActiveTab,
    setIsEditProfileOpen,
    setIsCreateStoryOpen,
  } = useWantok();

  const [activeProfileTab, setActiveProfileTab] = useState<
    'posts' | 'about' | 'friends' | 'photos'
  >('posts');

  const isMe = selectedProfile.id === currentUser.id;

  // Filter posts authored by this user
  const userPosts = posts.filter(p => p.author.id === selectedProfile.id);

  // Collect photos posted by this user
  const userPhotos = userPosts.flatMap(p => p.images || []);

  const profileFriends = users.filter(u => u.id !== selectedProfile.id);

  return (
    <div className="w-full max-w-5xl mx-auto pb-12">
      {/* COVER PHOTO & AVATAR HEADER */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-xs mb-4">
        {/* Cover Photo */}
        <div className="relative h-48 sm:h-72 md:h-80 w-full overflow-hidden bg-zinc-300 dark:bg-zinc-800 rounded-b-2xl">
          <img
            src={selectedProfile.coverPhoto}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          {isMe && (
            <button
              onClick={() => setIsEditProfileOpen(true)}
              className="absolute bottom-4 right-4 bg-white/90 hover:bg-white dark:bg-zinc-900/90 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5 cursor-pointer backdrop-blur-xs transition-colors"
            >
              <Camera className="w-4 h-4 text-emerald-600" />
              <span>Edit cover photo</span>
            </button>
          )}
        </div>

        {/* Profile Info Row */}
        <div className="px-4 sm:px-8 pb-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between -mt-16 sm:-mt-20 md:-mt-24 mb-4 gap-4">
            {/* Avatar & Names */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
              <div className="relative">
                <img
                  src={selectedProfile.avatar}
                  alt={selectedProfile.name}
                  className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-zinc-900 shadow-xl bg-white dark:bg-zinc-900"
                />
                {isMe && (
                  <button
                    onClick={() => setIsEditProfileOpen(true)}
                    className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-750 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-300 flex items-center justify-center shadow-md cursor-pointer border-2 border-white dark:border-zinc-900 transition-colors"
                    title="Change profile picture"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="mb-2">
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                  {selectedProfile.name}
                </h1>
                <div className="text-xs sm:text-sm text-zinc-500 font-medium mt-0.5">
                  {selectedProfile.friendsCount.toLocaleString()} friends · {selectedProfile.followersCount?.toLocaleString() || '1.2k'} followers
                </div>

                {/* Friend Avatars stack preview */}
                <div className="flex items-center justify-center sm:justify-start -space-x-2 mt-2">
                  {profileFriends.slice(0, 5).map(f => (
                    <img
                      key={f.id}
                      src={f.avatar}
                      alt={f.name}
                      onClick={() => viewProfile(f)}
                      className="w-7 h-7 rounded-full object-cover border-2 border-white dark:border-zinc-900 cursor-pointer hover:scale-110 transition-transform"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
              {isMe ? (
                <>
                  <button
                    onClick={() => setIsCreateStoryOpen(true)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Add to story</span>
                  </button>

                  <button
                    onClick={() => setIsEditProfileOpen(true)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit profile</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                    title="View creator analytics & dashboard"
                  >
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>Dashboard</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => openChat(selectedProfile)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message</span>
                  </button>

                  <button className="flex items-center gap-1.5 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-colors">
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    <span>Friends</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Profile Navigation Tabs (Posts, About, Friends, Photos) */}
          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-1 flex items-center gap-1 sm:gap-4 overflow-x-auto">
            {(['posts', 'about', 'friends', 'photos'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveProfileTab(tab)}
                className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold capitalize transition-colors relative cursor-pointer ${
                  activeProfileTab === tab
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg'
                }`}
              >
                {tab}
                {activeProfileTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-600 dark:bg-emerald-400 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PROFILE TAB CONTENT */}
      {activeProfileTab === 'posts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-2 sm:px-4">
          {/* LEFT COLUMN: INTRO, PHOTOS & FRIENDS PREVIEWS */}
          <div className="lg:col-span-5 space-y-4">
            {/* Intro Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs">
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 mb-2">Intro</h3>

              {selectedProfile.bio && (
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 text-center py-2 px-2 border-b border-zinc-100 dark:border-zinc-800 leading-relaxed italic">
                  &ldquo;{selectedProfile.bio}&rdquo;
                </p>
              )}

              <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                {selectedProfile.workplace && (
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>Works at <strong className="font-semibold">{selectedProfile.workplace}</strong></span>
                  </div>
                )}
                {selectedProfile.education && (
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>Studied at <strong className="font-semibold">{selectedProfile.education}</strong></span>
                  </div>
                )}
                {selectedProfile.location && (
                  <div className="flex items-center gap-2.5">
                    <Home className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>Lives in <strong className="font-semibold">{selectedProfile.location}</strong></span>
                  </div>
                )}
                {selectedProfile.relationship && (
                  <div className="flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>{selectedProfile.relationship}</span>
                  </div>
                )}
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{selectedProfile.joinedDate}</span>
                </div>
              </div>

              {isMe && (
                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="w-full mt-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Edit details
                </button>
              )}
            </div>

            {/* Photos Preview Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Photos</h3>
                  <span className="text-xs text-zinc-500">{userPhotos.length} photos</span>
                </div>
                <button
                  onClick={() => setActiveProfileTab('photos')}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  See all photos
                </button>
              </div>

              {userPhotos.length > 0 ? (
                <div className="grid grid-cols-3 gap-1.5 rounded-xl overflow-hidden">
                  {userPhotos.slice(0, 6).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt="Thumbnail"
                      className="aspect-square object-cover hover:opacity-90 transition-opacity cursor-pointer"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-500 py-3 text-center">No photos uploaded yet.</p>
              )}
            </div>

            {/* Friends Preview Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Friends</h3>
                  <span className="text-xs text-zinc-500">{selectedProfile.friendsCount} friends</span>
                </div>
                <button
                  onClick={() => setActiveProfileTab('friends')}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  See all friends
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {profileFriends.slice(0, 6).map(f => (
                  <div
                    key={f.id}
                    onClick={() => viewProfile(f)}
                    className="cursor-pointer group text-left"
                  >
                    <img
                      src={f.avatar}
                      alt={f.name}
                      className="w-full aspect-square rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 group-hover:opacity-90 transition-opacity"
                    />
                    <div className="font-semibold text-xs text-zinc-800 dark:text-zinc-200 mt-1 truncate group-hover:text-emerald-600">
                      {f.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: TIMELINE POSTS */}
          <div className="lg:col-span-7 space-y-4">
            {isMe && <CreatePostCard />}

            <div className="space-y-4">
              {userPosts.length > 0 ? (
                userPosts.map(p => <PostCard key={p.id} post={p} />)
              ) : (
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center text-zinc-500 text-sm">
                  {selectedProfile.name} has not posted anything yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT TAB */}
      {activeProfileTab === 'about' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs max-w-3xl mx-auto space-y-6">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-3">About {selectedProfile.name}</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selectedProfile.bio}
            </p>
          </div>

          <hr className="border-zinc-100 dark:border-zinc-800" />

          <div className="space-y-3">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Work & Education</h4>
            <div className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
              <div>🏢 {selectedProfile.workplace || 'Not specified'}</div>
              <div>🎓 {selectedProfile.education || 'Not specified'}</div>
            </div>
          </div>

          <hr className="border-zinc-100 dark:border-zinc-800" />

          <div className="space-y-3">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Places Lived</h4>
            <div className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
              <div>📍 {selectedProfile.location}</div>
            </div>
          </div>
        </div>
      )}

      {/* FRIENDS TAB */}
      {activeProfileTab === 'friends' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs max-w-4xl mx-auto">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            All Friends ({profileFriends.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileFriends.map(f => (
              <div
                key={f.id}
                className="flex items-center justify-between p-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800/60 transition-colors"
              >
                <div
                  onClick={() => viewProfile(f)}
                  className="flex items-center gap-3 cursor-pointer min-w-0"
                >
                  <img
                    src={f.avatar}
                    alt={f.name}
                    className="w-14 h-14 rounded-full object-cover border border-emerald-600 shrink-0"
                  />
                  <div className="min-w-0">
                    <h5 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate hover:text-emerald-600">
                      {f.name}
                    </h5>
                    <span className="text-xs text-zinc-500 truncate block">{f.location}</span>
                  </div>
                </div>

                <button
                  onClick={() => openChat(f)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  Message
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHOTOS TAB */}
      {activeProfileTab === 'photos' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs max-w-4xl mx-auto">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            All Photos ({userPhotos.length})
          </h3>
          {userPhotos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {userPhotos.map((img, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 hover:scale-105 transition-transform cursor-pointer"
                >
                  <img src={img} alt="User upload" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-zinc-500 text-sm">
              No photos have been uploaded by {selectedProfile.name} yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
