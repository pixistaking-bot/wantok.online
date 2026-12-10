import React from 'react';
import { UserCheck, UserPlus, Check, X, MessageCircle, Search } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

export const FriendsView: React.FC = () => {
  const {
    currentUser,
    users,
    friendRequests,
    acceptFriendRequest,
    declineFriendRequest,
    openChat,
    viewProfile,
  } = useWantok();

  const allFriends = users.filter(u => u.id !== currentUser.id);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-3 sm:px-6">
      {/* Title */}
      <div className="mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
          Wantok <span className="text-emerald-600 dark:text-emerald-400">Friends</span>
        </h1>
        <p className="text-xs text-zinc-500">
          Stay connected with your brothers, sisters, community, and kin
        </p>
      </div>

      {/* FRIEND REQUESTS SECTION */}
      {friendRequests.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <span>Friend Requests</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs">
                {friendRequests.length}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {friendRequests.map(user => (
              <div
                key={user.id}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div
                  onClick={() => viewProfile(user)}
                  className="cursor-pointer aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-3">
                  <h4
                    onClick={() => viewProfile(user)}
                    className="font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate hover:text-emerald-600 cursor-pointer"
                  >
                    {user.name}
                  </h4>
                  <p className="text-xs text-zinc-500 truncate mt-0.5">
                    {user.mutualFriends ? `${user.mutualFriends} mutual friends` : user.location}
                  </p>

                  <div className="mt-3 space-y-1.5">
                    <button
                      onClick={() => acceptFriendRequest(user.id)}
                      className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Confirm
                    </button>
                    <button
                      onClick={() => declineFriendRequest(user.id)}
                      className="w-full py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PEOPLE YOU MAY KNOW / SUGGESTIONS */}
      <div>
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          People You May Know in the Community
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {allFriends.map(user => (
            <div
              key={user.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div
                onClick={() => viewProfile(user)}
                className="cursor-pointer aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>

              <div className="p-3">
                <h4
                  onClick={() => viewProfile(user)}
                  className="font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate hover:text-emerald-600 cursor-pointer"
                >
                  {user.name}
                </h4>
                <p className="text-xs text-zinc-500 truncate mt-0.5">
                  {user.mutualFriends ? `${user.mutualFriends} mutual friends` : user.location}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => openChat(user)}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Message
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
