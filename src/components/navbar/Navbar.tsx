import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Home,
  Tv,
  Store,
  Users,
  Grid,
  Bell,
  MessageCircle,
  Moon,
  Sun,
  UserCheck,
  PlusCircle,
  Bookmark,
  LogOut,
  ChevronDown,
  X,
  Plus,
  Compass,
  Check,
  BarChart3,
  Cloud,
  ShieldCheck,
  LogIn,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { MainTab, User } from '../../types';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    users,
    switchUser,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    theme,
    themeMode,
    toggleTheme,
    unreadNotifsCount,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    viewProfile,
    openChat,
    setIsCreatePostOpen,
    setIsCreateStoryOpen,
    setIsCreateListingOpen,
    setIsCreateGroupOpen,
    firebaseUser,
    firebaseStatus,
    signInWithGoogle,
    signOutUser,
  } = useWantok();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMessengerOpen, setIsMessengerOpen] = useState(false);
  const [isNotifsOpen, setIsNotifsOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const messengerRef = useRef<HTMLDivElement>(null);
  const notifsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close popups on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) setIsMenuOpen(false);
      if (messengerRef.current && !messengerRef.current.contains(target)) setIsMessengerOpen(false);
      if (notifsRef.current && !notifsRef.current.contains(target)) setIsNotifsOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setIsProfileMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: MainTab; label: string; icon: React.ElementType }[] = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'watch', label: 'Watch', icon: Tv },
    { id: 'marketplace', label: 'Marketplace', icon: Store },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'friends', label: 'Friends', icon: UserCheck },
  ];

  const mobileNavItems: { id: MainTab; label: string; icon: React.ElementType }[] = [
    ...navItems,
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-xs transition-colors">
      <div className="h-14 px-2.5 sm:px-4 flex items-center justify-between gap-2 w-full">
        {/* LEFT SECTION: Logo & Search */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0 min-w-0">
          <button
            onClick={() => {
              setActiveTab('feed');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group cursor-pointer shrink-0"
            title="Wantok Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-linear-to-tr from-emerald-700 via-emerald-600 to-teal-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-xl sm:text-2xl tracking-tighter select-none">W</span>
            </div>
            <span className="hidden xl:inline-block font-extrabold text-2xl tracking-tight text-emerald-700 dark:text-emerald-400">
              wantok
            </span>
          </button>

          {/* Desktop/Tablet Search Input */}
          <div className="hidden sm:block relative">
            <div
              className={`flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 rounded-full px-3 py-2 h-10 transition-all ${
                isSearchOpen ? 'sm:w-64 md:w-72 lg:w-80 shadow-md ring-2 ring-emerald-500/50' : 'sm:w-44 md:w-56 lg:w-60'
              }`}
            >
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="text"
                placeholder="Search Wantok..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => !searchQuery && setIsSearchOpen(false)}
                className="bg-transparent border-none outline-hidden text-sm w-full text-zinc-800 dark:text-zinc-100 placeholder-zinc-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Search Toggle Button */}
          <button
            onClick={() => setIsSearchOpen(prev => !prev)}
            className={`sm:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isSearchOpen || searchQuery
                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
            title="Search Wantok"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* CENTER SECTION: Main Navigation Tabs (Tablet & Desktop >= md) */}
        <nav className="hidden md:flex items-center h-full max-w-2xl flex-1 justify-center px-2 lg:px-6 min-w-0">
          <div className="flex items-center h-full gap-1 lg:gap-3 w-full max-w-lg justify-around">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative flex items-center justify-center h-full px-3 lg:px-6 rounded-lg cursor-pointer transition-all ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`}
                  title={item.label}
                >
                  <Icon className={`w-6 h-6 transition-transform ${isActive ? 'scale-110' : ''}`} />
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-600 dark:bg-emerald-500 rounded-t-full shadow-xs" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* RIGHT SECTION: Quick Actions, Messenger, Notifications, Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Create Grid Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                setIsMessengerOpen(false);
                setIsNotifsOpen(false);
                setIsProfileMenuOpen(false);
              }}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                isMenuOpen
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
              title="Create Menu"
            >
              <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {isMenuOpen && (
              <div className="fixed sm:absolute left-2 right-2 sm:left-auto sm:right-0 top-15 sm:top-12 sm:w-72 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl py-3 px-3 z-50 text-left animate-in fade-in slide-in-from-top-2 duration-150">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 px-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  Create
                </h3>
              <div className="mt-2 space-y-1">
                <button
                  onClick={() => {
                    setIsCreatePostOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Post</div>
                    <div className="text-xs text-zinc-500">Share what is on your mind</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setIsCreateStoryOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Story</div>
                    <div className="text-xs text-zinc-500">Share a photo or brief update</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setIsCreateListingOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Marketplace Listing</div>
                    <div className="text-xs text-zinc-500">Sell items to your community</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setIsCreateGroupOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Group</div>
                    <div className="text-xs text-zinc-500">Connect with people who share your passions</div>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Messenger Icon & Dropdown */}
        <div className="relative" ref={messengerRef}>
          <button
            onClick={() => {
              setIsMessengerOpen(!isMessengerOpen);
              setIsMenuOpen(false);
              setIsNotifsOpen(false);
              setIsProfileMenuOpen(false);
            }}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center relative cursor-pointer transition-colors ${
              isMessengerOpen
                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
            title="Messenger"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full" />
          </button>

          {isMessengerOpen && (
            <div className="fixed sm:absolute left-2 right-2 sm:left-auto sm:right-0 top-15 sm:top-12 sm:w-80 md:w-96 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl py-3 px-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-100 dark:border-zinc-800 px-2">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Chats</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  Wantok Direct
                </span>
              </div>
              <div className="space-y-1 max-h-80 overflow-y-auto">
                {users
                  .filter(u => u.id !== currentUser.id)
                  .map(user => (
                    <button
                      key={user.id}
                      onClick={() => {
                        openChat(user);
                        setIsMessengerOpen(false);
                      }}
                      className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors text-left cursor-pointer"
                    >
                      <div className="relative shrink-0">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-11 h-11 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                        />
                        {user.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                          {user.name}
                        </div>
                        <div className="text-xs text-zinc-500 truncate">
                          {user.bio || 'Active on Wantok'}
                        </div>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Icon & Dropdown */}
        <div className="relative" ref={notifsRef}>
          <button
            onClick={() => {
              setIsNotifsOpen(!isNotifsOpen);
              setIsMenuOpen(false);
              setIsMessengerOpen(false);
              setIsProfileMenuOpen(false);
            }}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center relative cursor-pointer transition-colors ${
              isNotifsOpen
                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
            title="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            {unreadNotifsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-zinc-900 animate-pulse">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {isNotifsOpen && (
            <div className="fixed sm:absolute left-2 right-2 sm:left-auto sm:right-0 top-15 sm:top-12 sm:w-80 md:w-96 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl py-3 px-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-100 dark:border-zinc-800 px-2">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Notifications</h3>
                {unreadNotifsCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="space-y-1.5 max-h-96 overflow-y-auto">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`flex items-start gap-3 p-2 rounded-xl transition-colors cursor-pointer ${
                      n.isRead
                        ? 'hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                        : 'bg-emerald-50/60 dark:bg-emerald-950/30 hover:bg-emerald-100/60'
                    }`}
                  >
                    <img
                      src={n.sender.avatar}
                      alt={n.sender.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-snug">
                        <strong className="font-semibold text-zinc-900 dark:text-zinc-100 mr-1">
                          {n.sender.name}
                        </strong>
                        {n.text}
                      </p>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium block mt-1">
                        {n.timestamp}
                      </span>
                    </div>
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Account Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setIsProfileMenuOpen(!isProfileMenuOpen);
              setIsMenuOpen(false);
              setIsMessengerOpen(false);
              setIsNotifsOpen(false);
            }}
            className="flex items-center gap-1.5 p-0.5 rounded-full hover:ring-2 hover:ring-emerald-500 transition-all cursor-pointer"
            title="Account & Settings"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover border border-emerald-600"
            />
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500 hidden sm:block" />
          </button>

          {isProfileMenuOpen && (
            <div className="fixed sm:absolute left-2 right-2 sm:left-auto sm:right-0 top-15 sm:top-12 sm:w-80 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl py-3 px-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* Profile Card button */}
              <button
                onClick={() => {
                  viewProfile(currentUser);
                  setIsProfileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-left"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-base text-zinc-900 dark:text-zinc-100 truncate">
                    {currentUser.name}
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    See your profile
                  </div>
                </div>
              </button>

              <hr className="my-2 border-zinc-100 dark:border-zinc-800" />

              {/* Professional Dashboard Link */}
              <button
                onClick={() => {
                  setActiveTab('dashboard');
                  setIsProfileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-sm font-semibold transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Professional Dashboard</div>
                    <div className="text-[11px] text-zinc-500 font-normal">Real-time content performance</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white animate-pulse">
                  Live
                </span>
              </button>

              {/* Cloud Sync & Firebase Status */}
              <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 my-1">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <Cloud className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">wantok-c34dc</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    firebaseStatus === 'connected'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${firebaseStatus === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    {firebaseStatus === 'connected' ? 'Connected' : 'Connecting'}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {firebaseUser ? (
                    <div className="flex items-center justify-between mt-1">
                      <span className="truncate max-w-[160px] font-medium text-emerald-700 dark:text-emerald-300">
                        {firebaseUser.email || firebaseUser.displayName || 'Authenticated'}
                      </span>
                      <button
                        onClick={() => signOutUser()}
                        className="text-[10px] text-red-500 hover:underline font-semibold"
                      >
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => signInWithGoogle()}
                      className="w-full mt-1.5 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      Sign in with Google
                    </button>
                  )}
                </div>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-sm font-medium transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    {theme === 'dark' ? <Moon className="w-4 h-4 text-emerald-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                  </div>
                  <span>Display Mode</span>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200">
                  {themeMode === 'auto'
                    ? `Auto (${theme === 'dark' ? 'Dark' : 'Light'})`
                    : theme === 'dark'
                    ? 'Dark'
                    : 'Light'}
                </span>
              </button>

              {/* Switch User Demo Helper */}
              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 px-2 pb-1.5">
                  Switch Wantok Profile
                </div>
                <div className="space-y-1">
                  {users.slice(0, 4).map(u => (
                    <button
                      key={u.id}
                      onClick={() => {
                        switchUser(u.id);
                        setIsProfileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        u.id === currentUser.id
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 font-bold text-emerald-700 dark:text-emerald-300'
                          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <img src={u.avatar} alt={u.name} className="w-6 h-6 rounded-full object-cover" />
                        <span>{u.name}</span>
                      </div>
                      {u.id === currentUser.id && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Expandable Mobile Search Row */}
      {isSearchOpen && (
        <div className="sm:hidden px-3 pb-2.5 pt-1 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 rounded-full px-3 py-2">
            <Search className="w-4 h-4 text-zinc-500 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search Wantok..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-hidden text-sm w-full text-zinc-800 dark:text-zinc-100 placeholder-zinc-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Small-Tablet Navigation Row (< md) */}
      <nav className="md:hidden flex items-center justify-around border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 h-11 px-1">
        {mobileNavItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`relative flex-1 flex items-center justify-center h-full cursor-pointer transition-colors ${
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
              title={item.label}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5" />
              {isActive && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-t-full" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
