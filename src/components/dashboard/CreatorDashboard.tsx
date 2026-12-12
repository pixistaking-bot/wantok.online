import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Calendar,
  Sparkles,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  MapPin,
  Award,
  DollarSign,
  Activity,
  Plus,
  RefreshCw,
  Zap,
  CheckCircle,
  Download,
  Sliders,
  ChevronRight,
  Star,
  ExternalLink,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { Post } from '../../types';

interface LiveEvent {
  id: string;
  type: 'reaction' | 'comment' | 'share' | 'follow' | 'star';
  user: string;
  avatar: string;
  text: string;
  time: string;
}

const INITIAL_LIVE_EVENTS: LiveEvent[] = [
  {
    id: 'e1',
    type: 'star',
    user: 'Grace Tau',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    text: 'Sent 100 Wantok Stars 🌟 on your Highland harvest post!',
    time: 'Just now',
  },
  {
    id: 'e2',
    type: 'share',
    user: 'David Buka',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    text: 'Shared your post to Wantok Techies PNG community feed',
    time: '2m ago',
  },
  {
    id: 'e3',
    type: 'follow',
    user: 'Tania Vagi',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    text: 'Started following your creator profile from Mount Hagen',
    time: '5m ago',
  },
  {
    id: 'e4',
    type: 'comment',
    user: 'Joshua Temu',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80',
    text: 'Commented: "Top notch content brother, inspiring the youth!"',
    time: '12m ago',
  },
];

export const CreatorDashboard: React.FC = () => {
  const { currentUser, posts, setIsCreatePostOpen, viewProfile } = useWantok();

  const [timeRange, setTimeRange] = useState<'today' | '7d' | '28d' | '90d'>('28d');
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'content' | 'audience' | 'monetization'>('overview');
  const [activeLiveViewers, setActiveLiveViewers] = useState(148);
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>(INITIAL_LIVE_EVENTS);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedPostForModal, setSelectedPostForModal] = useState<Post | null>(null);
  const [boostModalPost, setBoostModalPost] = useState<Post | null>(null);
  const [boostSuccess, setBoostSuccess] = useState(false);

  // Filter posts authored by current user
  const userPosts = posts.filter(p => p.author.id === currentUser.id);

  // Live viewers simulation pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLiveViewers(prev => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(90, prev + delta);
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Compute aggregate stats based on user's posts
  const totalReactions = userPosts.reduce(
    (acc, p) => acc + Object.values(p.reactions).reduce((a, b) => a + b, 0),
    0
  );
  const totalComments = userPosts.reduce((acc, p) => acc + p.comments.length, 0);
  const totalShares = userPosts.reduce((acc, p) => acc + p.sharesCount, 0);
  const totalEngagements = totalReactions + totalComments + totalShares;

  // Scale metrics based on selected time range
  const timeMultipliers = {
    today: 0.12,
    '7d': 0.45,
    '28d': 1.0,
    '90d': 2.8,
  };
  const multiplier = timeMultipliers[timeRange];

  const estimatedReach = Math.round((142800 + totalEngagements * 85) * multiplier);
  const displayedEngagements = Math.round((36400 + totalEngagements * 40) * multiplier);
  const netFollowersGain = Math.round(412 * multiplier);
  const videoMinutesViewed = Math.round(89400 * multiplier);
  const earningsKina = Math.round(1850 * multiplier);

  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExportData = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportNotice('Creator Performance Report (.CSV) downloaded successfully!');
      setTimeout(() => setExportNotice(null), 4000);
    }, 1000);
  };

  const handleSimulateNewInteraction = () => {
    const dummyNames = ['Grace Tau', 'David Buka', 'Marcus Kove', 'Leilani Wari', 'Joshua Temu'];
    const dummyTypes: ('reaction' | 'comment' | 'share' | 'star')[] = ['star', 'share', 'reaction', 'comment'];
    const randomUser = dummyNames[Math.floor(Math.random() * dummyNames.length)];
    const randomType = dummyTypes[Math.floor(Math.random() * dummyTypes.length)];

    const newEvt: LiveEvent = {
      id: 'evt_' + Date.now(),
      type: randomType,
      user: randomUser,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
      text: randomType === 'star' ? 'Sent 50 Wantok Stars 🌟' : 'Shared your latest post with their followers',
      time: 'Just now',
    };

    setLiveEvents(prev => [newEvt, ...prev.slice(0, 7)]);
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-6 px-3 sm:px-6">
      {/* CREATOR HEADER BANNER */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-xs mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Creator Profile Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-4 border-emerald-600 shadow-md"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full flex items-center justify-center text-white text-[10px]">
                ✓
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {currentUser.name}
                </h1>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Wantok Verified Creator
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                Professional Dashboard · {currentUser.followersCount.toLocaleString()} followers · Port Moresby Hub
              </p>
            </div>
          </div>

          {/* Real-time Status Badge & Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Live Pulse Indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-500/30 rounded-full text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>LIVE PULSE: {activeLiveViewers} active now</span>
            </div>

            {/* Quick Create Post */}
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create Post</span>
            </button>

            {/* Export Report */}
            <button
              onClick={handleExportData}
              disabled={isExporting}
              className="flex items-center gap-1.5 px-3 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} />
              <span className="hidden sm:inline">{isExporting ? 'Exporting...' : 'Export CSV'}</span>
            </button>
          </div>
        </div>

        {exportNotice && (
          <div className="mt-4 p-3 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold flex items-center justify-between animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{exportNotice}</span>
            </div>
            <button
              onClick={() => setExportNotice(null)}
              className="text-emerald-700 dark:text-emerald-400 hover:underline text-[11px]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TIME RANGE SELECTOR */}
        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl w-full sm:w-fit">
            {(
              [
                { id: 'today', label: 'Today (Live)' },
                { id: '7d', label: 'Last 7 Days' },
                { id: '28d', label: 'Last 28 Days' },
                { id: '90d', label: 'Last 90 Days' },
              ] as const
            ).map(tab => (
              <button
                key={tab.id}
                onClick={() => setTimeRange(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  timeRange === tab.id
                    ? 'bg-white dark:bg-zinc-700 text-emerald-700 dark:text-emerald-300 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Updates in real-time every 5 seconds</span>
            <button
              onClick={handleSimulateNewInteraction}
              className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
            >
              <Zap className="w-3 h-3" />
              <span>Simulate Interaction</span>
            </button>
          </div>
        </div>
      </div>

      {/* DASHBOARD NAVIGATION TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-zinc-200 dark:border-zinc-800 no-scrollbar">
        {(
          [
            { id: 'overview', label: 'Overview & Analytics', icon: BarChart3 },
            { id: 'content', label: `Content Performance (${userPosts.length})`, icon: TrendingUp },
            { id: 'audience', label: 'Audience & Demographics', icon: Users },
            { id: 'monetization', label: 'Monetization & Stars', icon: Star },
          ] as const
        ).map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-750'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: OVERVIEW */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 CORE KPI CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Post Reach */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Post Reach</span>
                <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {estimatedReach.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                <ArrowUpRight className="w-4 h-4" />
                <span>+24.8% vs last period</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '74%' }} />
              </div>
            </div>

            {/* Post Engagement */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Engagements</span>
                <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-600 flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {displayedEngagements.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                <ArrowUpRight className="w-4 h-4" />
                <span>+31.4% vs last period</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full" style={{ width: '82%' }} />
              </div>
            </div>

            {/* Net Followers */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Net Followers</span>
                <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                +{netFollowersGain.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                <ArrowUpRight className="w-4 h-4" />
                <span>+18.9% growth velocity</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            {/* Creator Stars & Earnings */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Wantok Stars</span>
                <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
                  <Star className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                PGK {earningsKina.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-500 mt-2">
                <span>{(earningsKina * 2).toLocaleString()} Stars received</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '90%' }} />
              </div>
            </div>
          </div>

          {/* TWO-COLUMN: REAL-TIME ACTIVITY STREAM & AUDIENCE VELOCITY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Real-time Interaction Feed */}
            <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                    Real-Time Engagement Stream
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                  Live
                </span>
              </div>

              <div className="space-y-3">
                {liveEvents.map(evt => (
                  <div
                    key={evt.id}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 transition-colors animate-in fade-in slide-in-from-top-1"
                  >
                    <img
                      src={evt.avatar}
                      alt={evt.user}
                      className="w-9 h-9 rounded-full object-cover border border-emerald-500 shrink-0 mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                          {evt.user}
                        </span>
                        <span className="text-[10px] text-zinc-400">{evt.time}</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5 leading-snug">
                        {evt.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Highlights & Recommendations */}
            <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                    Creator Growth Insights
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl">
                    <h5 className="font-bold text-xs text-emerald-800 dark:text-emerald-200">
                      High Peak Engagement Window
                    </h5>
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1 leading-relaxed">
                      Your Wantok followers are most active between <strong>6:00 PM and 9:30 PM (PNG Time)</strong>. Posting during this window yields +45% higher reach!
                    </p>
                  </div>

                  <div className="p-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 rounded-2xl">
                    <h5 className="font-bold text-xs text-teal-800 dark:text-teal-200">
                      Visual & Culture Stories Win
                    </h5>
                    <p className="text-xs text-teal-700 dark:text-teal-300 mt-1 leading-relaxed">
                      Posts with Highlands, Coastal reefs, or traditional craft photos average <strong>380+ reactions</strong> each.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  onClick={() => setActiveSubTab('content')}
                  className="w-full py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Analyze Content Diagnostics</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: CONTENT PERFORMANCE TABLE */}
      {activeSubTab === 'content' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Published Content Metrics
              </h3>
              <p className="text-xs text-zinc-500">
                Detailed reach, impressions, and engagement diagnostics for each of your posts
              </p>
            </div>

            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Post</span>
            </button>
          </div>

          {/* Posts Table */}
          {userPosts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-600 dark:text-zinc-300">
                <thead className="bg-zinc-50 dark:bg-zinc-800 text-[11px] uppercase tracking-wider font-bold text-zinc-500">
                  <tr>
                    <th className="p-3 rounded-l-xl">Post Content</th>
                    <th className="p-3">Privacy</th>
                    <th className="p-3">Reach</th>
                    <th className="p-3">Reactions</th>
                    <th className="p-3">Comments</th>
                    <th className="p-3">Shares</th>
                    <th className="p-3">Engagement Rate</th>
                    <th className="p-3 rounded-r-xl text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {userPosts.map(post => {
                    const reactSum = Object.values(post.reactions).reduce((a, b) => a + b, 0);
                    const mockReach = reactSum > 0 ? reactSum * 22 : 120;
                    const engRate = ((reactSum + post.comments.length + post.sharesCount) / mockReach * 100).toFixed(1);

                    return (
                      <tr key={post.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="p-3 max-w-xs">
                          <div className="flex items-center gap-2.5">
                            {post.images && post.images.length > 0 ? (
                              <img
                                src={post.images[0]}
                                alt="thumb"
                                className="w-10 h-10 rounded-lg object-cover shrink-0"
                              />
                            ) : (
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-[10px] shrink-0"
                                style={{ background: post.gradientBg || '#059669' }}
                              >
                                T
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 truncate">
                                {post.content}
                              </p>
                              <span className="text-[10px] text-zinc-400">{post.timestamp}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 capitalize font-medium">{post.privacy}</td>
                        <td className="p-3 font-bold text-zinc-900 dark:text-zinc-100">
                          {mockReach.toLocaleString()}
                        </td>
                        <td className="p-3 font-semibold text-emerald-600">
                          {reactSum}
                        </td>
                        <td className="p-3">{post.comments.length}</td>
                        <td className="p-3">{post.sharesCount}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                            {engRate}%
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => setBoostModalPost(post)}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-xs"
                          >
                            Boost
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-zinc-500 text-sm">
              You haven&apos;t created any posts yet. Click &quot;Create Post&quot; above to publish your first content!
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: AUDIENCE & DEMOGRAPHICS */}
      {activeSubTab === 'audience' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Top Regional Follower Base */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                Top Wantok Follower Regions
              </h3>
            </div>

            <div className="space-y-3">
              {[
                { name: 'Port Moresby (NCD)', percentage: 44, count: '1,710 followers' },
                { name: 'Lae (Morobe Province)', percentage: 24, count: '930 followers' },
                { name: 'Goroka (Eastern Highlands)', percentage: 14, count: '540 followers' },
                { name: 'Madang Coastal', percentage: 10, count: '390 followers' },
                { name: 'Rabaul & Islands', percentage: 8, count: '310 followers' },
              ].map(item => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {item.name}
                    </span>
                    <span className="font-bold text-zinc-500">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Age & Demographic Breakdown */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <Users className="w-4 h-4 text-teal-600" />
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                Age & Community Demographics
              </h3>
            </div>

            <div className="space-y-3">
              {[
                { range: '25 - 34 years old', percentage: 46 },
                { range: '18 - 24 years old', percentage: 32 },
                { range: '35 - 44 years old', percentage: 14 },
                { range: '45+ years old', percentage: 8 },
              ].map(item => (
                <div key={item.range} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {item.range}
                    </span>
                    <span className="font-bold text-zinc-500">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-teal-500 h-full rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-around text-xs text-zinc-600 dark:text-zinc-400">
              <div className="text-center">
                <span className="block font-black text-base text-zinc-900 dark:text-zinc-100">54%</span>
                <span>Male Followers</span>
              </div>
              <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="text-center">
                <span className="block font-black text-base text-zinc-900 dark:text-zinc-100">46%</span>
                <span>Female Followers</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: MONETIZATION & WANTOK STARS */}
      {activeSubTab === 'monetization' && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                  Wantok Stars & Creator Fund
                </h3>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  Active & Eligible
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-1">
                Monetize your posts, community guides, and live streams directly with Wantok community tips
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-zinc-500 block">Available Balance</span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                PGK {earningsKina.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-xs text-zinc-500 font-bold uppercase">Total Stars Received</span>
              <div className="text-xl font-black text-amber-500 mt-1">
                {(earningsKina * 2).toLocaleString()} 🌟
              </div>
              <span className="text-[11px] text-zinc-400 block mt-1">From 48 supporters</span>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-xs text-zinc-500 font-bold uppercase">Next Bank Payout</span>
              <div className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                Nov 1, 2026
              </div>
              <span className="text-[11px] text-emerald-600 block mt-1">Direct Bank of South Pacific</span>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-xs text-zinc-500 font-bold uppercase">Payout Threshold</span>
              <div className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                PGK 100.00
              </div>
              <span className="text-[11px] text-emerald-600 block mt-1">Threshold reached ✓</span>
            </div>
          </div>
        </div>
      )}

      {/* BOOST POST MODAL */}
      {boostModalPost && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              <span>Boost Post to Reach More Wantoks</span>
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Increase your reach by delivering this post across Papua New Guinea and the Pacific.
            </p>

            <div className="my-4 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl text-xs text-zinc-700 dark:text-zinc-300">
              <strong>Post:</strong> &ldquo;{boostModalPost.content.slice(0, 100)}...&rdquo;
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Target Audience Region</label>
                <select className="w-full p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-hidden">
                  <option>All Papua New Guinea (Nationwide)</option>
                  <option>Port Moresby & Central Province</option>
                  <option>Highlands Region (Goroka / Hagen / Simbu)</option>
                  <option>Momase Coastal (Lae / Madang / Wewak)</option>
                  <option>New Guinea Islands (Rabaul / Buka / Kavieng)</option>
                </select>
              </div>

              <div>
                <label className="font-bold block mb-1">Campaign Budget</label>
                <div className="grid grid-cols-3 gap-2">
                  {['PGK 20', 'PGK 50', 'PGK 100'].map(b => (
                    <button
                      key={b}
                      className="py-1.5 px-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 hover:text-emerald-600 font-bold rounded-xl border border-zinc-200 dark:border-zinc-700"
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {boostSuccess ? (
              <div className="mt-4 p-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl text-center flex items-center justify-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                <span>Campaign approved! Boost is now live!</span>
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-2">
                <button
                  onClick={() => {
                    setBoostSuccess(true);
                    setTimeout(() => {
                      setBoostSuccess(false);
                      setBoostModalPost(null);
                    }, 1500);
                  }}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md cursor-pointer transition-colors"
                >
                  Confirm Boost (PGK 50)
                </button>
                <button
                  onClick={() => setBoostModalPost(null)}
                  className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
