import React from 'react';
import { WantokProvider, useWantok } from './context/WantokContext';
import { Navbar } from './components/navbar/Navbar';
import { LeftSidebar } from './components/leftSidebar/LeftSidebar';
import { RightSidebar } from './components/rightSidebar/RightSidebar';
import { Feed } from './components/feed/Feed';
import { WatchView } from './components/watch/WatchView';
import { MarketplaceView } from './components/marketplace/MarketplaceView';
import { GroupsView } from './components/groups/GroupsView';
import { ProfileView } from './components/profile/ProfileView';
import { FriendsView } from './components/friends/FriendsView';
import { SavedView } from './components/saved/SavedView';
import { CreatorDashboard } from './components/dashboard/CreatorDashboard';
import { MessengerFloatingChat } from './components/messenger/MessengerFloatingChat';
import { CreatePostModal } from './components/modals/CreatePostModal';
import { StoryViewerModal } from './components/modals/StoryViewerModal';
import { CreateStoryModal } from './components/modals/CreateStoryModal';
import { CreateListingModal } from './components/modals/CreateListingModal';
import { CreateGroupModal } from './components/modals/CreateGroupModal';
import { EditProfileModal } from './components/modals/EditProfileModal';

const MainLayout: React.FC = () => {
  const { activeTab } = useWantok();

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors">
      {/* Top Navbar matching Facebook in Wantok Green */}
      <Navbar />

      {/* Main Body */}
      <div className="flex-1 flex justify-center w-full min-w-0">
        {activeTab === 'feed' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full max-w-2xl mx-auto px-2 sm:px-4 py-2">
              <Feed />
            </main>
            <RightSidebar />
          </div>
        )}

        {activeTab === 'watch' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <WatchView />
            </main>
            <div className="w-20 hidden 2xl:block shrink-0" />
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <MarketplaceView />
            </main>
            <div className="w-10 hidden 2xl:block shrink-0" />
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <GroupsView />
            </main>
            <div className="w-10 hidden 2xl:block shrink-0" />
          </div>
        )}

        {activeTab === 'profile' && (
          <main className="flex-1 min-w-0 w-full py-2">
            <ProfileView />
          </main>
        )}

        {activeTab === 'friends' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <FriendsView />
            </main>
            <div className="w-10 hidden 2xl:block shrink-0" />
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <SavedView />
            </main>
            <RightSidebar />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="w-full min-w-0 flex justify-between">
            <LeftSidebar />
            <main className="flex-1 min-w-0 w-full py-2">
              <CreatorDashboard />
            </main>
            <div className="w-10 hidden 2xl:block shrink-0" />
          </div>
        )}
      </div>

      {/* Floating Messenger Popups at bottom right */}
      <MessengerFloatingChat />

      {/* Global Modals */}
      <CreatePostModal />
      <StoryViewerModal />
      <CreateStoryModal />
      <CreateListingModal />
      <CreateGroupModal />
      <EditProfileModal />
    </div>
  );
};

export default function App() {
  return (
    <WantokProvider>
      <MainLayout />
    </WantokProvider>
  );
}
