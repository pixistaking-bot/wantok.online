import React from 'react';
import {
  Gift,
  Search,
  MoreHorizontal,
  ExternalLink,
  UserCheck,
  Check,
  X,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

export const RightSidebar: React.FC = () => {
  const {
    users,
    currentUser,
    openChat,
    friendRequests,
    acceptFriendRequest,
    declineFriendRequest,
  } = useWantok();

  const contacts = users.filter(u => u.id !== currentUser.id);

  return (
    <aside className="w-72 xl:w-80 shrink-0 hidden xl:block sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-2 py-3 space-y-4">
      {/* Sponsored Cards */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-2 mb-2">
          <span>Sponsored</span>
        </div>
        <div className="space-y-3">
          <a
            href="#sponsored-kokopo"
            onClick={e => e.preventDefault()}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors group cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=300&auto=format&fit=crop&q=80"
              alt="Kokopo Beach Resort"
              className="w-24 h-20 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 line-clamp-1">
                Kokopo Beach Bungalows
              </h4>
              <span className="text-[11px] text-zinc-500 block truncate">kokopobeach.com.pg</span>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-0.5">
                Experience pristine tropical waters and volcano sunsets. Book direct for 25% off.
              </p>
            </div>
          </a>

          <a
            href="#sponsored-coffee"
            onClick={e => e.preventDefault()}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors group cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80"
              alt="Highland Arabica"
              className="w-24 h-20 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 line-clamp-1">
                Goroka Highlands Roast
              </h4>
              <span className="text-[11px] text-zinc-500 block truncate">gorokaroastery.pg</span>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-0.5">
                Freshly roasted single-origin organic arabica coffee shipped directly to your door.
              </p>
            </div>
          </a>
        </div>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      {/* Friend Requests */}
      {friendRequests.length > 0 && (
        <div>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-2 mb-2">
            <span>Friend Requests</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-xs cursor-pointer hover:underline">
              See all
            </span>
          </div>

          <div className="space-y-2">
            {friendRequests.map(req => (
              <div
                key={req.id}
                className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xs"
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={req.avatar}
                    alt={req.name}
                    className="w-10 h-10 rounded-full object-cover border border-emerald-600 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                      {req.name}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {req.mutualFriends ? `${req.mutualFriends} mutual friends` : req.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => acceptFriendRequest(req.id)}
                    className="flex-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Confirm
                  </button>
                  <button
                    onClick={() => declineFriendRequest(req.id)}
                    className="flex-1 py-1.5 px-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Birthdays Widget */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-2 mb-2">
          <span>Birthdays</span>
        </div>
        <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">
            <strong>Joshua Temu</strong> has a birthday today. Wish him all the best on his timeline!
          </p>
        </div>
      </div>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      {/* Contacts List */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-2 mb-2">
          <span>Contacts</span>
          <div className="flex items-center gap-2 text-zinc-500">
            <Search className="w-3.5 h-3.5 cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-300" />
            <MoreHorizontal className="w-3.5 h-3.5 cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-300" />
          </div>
        </div>

        <div className="space-y-1">
          {contacts.map(contact => (
            <button
              key={contact.id}
              onClick={() => openChat(contact)}
              className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors text-left cursor-pointer group"
            >
              <div className="relative shrink-0">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="w-8 h-8 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                />
                {contact.isOnline && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full" />
                )}
              </div>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                {contact.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
