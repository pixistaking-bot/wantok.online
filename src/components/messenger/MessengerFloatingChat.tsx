import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Minus,
  Send,
  ThumbsUp,
  Phone,
  Video,
  Smile,
  Image as ImageIcon,
  Check,
  CheckCheck,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { User } from '../../types';

interface SingleChatBoxProps {
  partner: User;
  onClose: () => void;
}

const SingleChatBox: React.FC<SingleChatBoxProps> = ({ partner, onClose }) => {
  const { currentUser, chatMessages, sendMessage } = useWantok();
  const [inputText, setInputText] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [callActive, setCallActive] = useState<'audio' | 'video' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = chatMessages[partner.id] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isMinimized]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(partner.id, inputText);
    setInputText('');
  };

  const handleSendThumb = () => {
    sendMessage(partner.id, '👍', true);
  };

  if (isMinimized) {
    return (
      <div
        onClick={() => setIsMinimized(false)}
        className="w-full sm:w-56 h-11 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-t-2xl shadow-xl px-3 flex items-center justify-between cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative shrink-0">
            <img src={partner.avatar} alt={partner.name} className="w-7 h-7 rounded-full object-cover" />
            {partner.isOnline && (
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 border border-white dark:border-zinc-800 rounded-full" />
            )}
          </div>
          <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
            {partner.name}
          </span>
        </div>
        <button
          onClick={e => {
            e.stopPropagation();
            onClose();
          }}
          className="text-zinc-400 hover:text-zinc-600 p-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full sm:w-80 h-[min(24rem,calc(100dvh-5rem))] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-t-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
      {/* Header */}
      <div className="p-2.5 bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0">
            <img
              src={partner.avatar}
              alt={partner.name}
              className="w-8 h-8 rounded-full object-cover border border-emerald-600"
            />
            {partner.isOnline && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-zinc-800 rounded-full" />
            )}
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {partner.name}
            </h4>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-medium">
              {partner.isOnline ? 'Active now' : 'Wantok Member'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-zinc-500">
          <button
            onClick={() => setCallActive('audio')}
            className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full cursor-pointer"
            title="Audio call"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
          </button>
          <button
            onClick={() => setCallActive('video')}
            className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full cursor-pointer"
            title="Video call"
          >
            <Video className="w-3.5 h-3.5 text-emerald-600" />
          </button>
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full cursor-pointer"
            title="Minimize"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full cursor-pointer"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated Call Overlay */}
      {callActive && (
        <div className="absolute inset-0 z-30 bg-black/90 flex flex-col items-center justify-center p-4 text-white">
          <img
            src={partner.avatar}
            alt={partner.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500 mb-3 animate-pulse"
          />
          <h5 className="font-bold text-base">{partner.name}</h5>
          <span className="text-xs text-emerald-400 mt-1">
            {callActive === 'video' ? 'Connecting HD video call...' : 'Calling Wantok phone...'}
          </span>
          <button
            onClick={() => setCallActive(null)}
            className="mt-6 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs font-bold shadow-lg cursor-pointer"
          >
            End Call
          </button>
        </div>
      )}

      {/* Messages Stream */}
      <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-zinc-50/50 dark:bg-zinc-900/40 text-xs">
        {/* Intro greeting */}
        <div className="text-center py-2 text-zinc-400 text-[11px]">
          Connected on Wantok Messenger 🌿
        </div>

        {messages.map(msg => {
          const isFromMe = msg.senderId === currentUser.id;

          if (msg.isSticker) {
            return (
              <div
                key={msg.id}
                className={`flex ${isFromMe ? 'justify-end' : 'justify-start'}`}
              >
                <span className="text-4xl hover:scale-110 transition-transform cursor-pointer">
                  👍
                </span>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isFromMe ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[78%] px-3 py-2 rounded-2xl ${
                  isFromMe
                    ? 'bg-emerald-600 text-white rounded-br-xs shadow-xs'
                    : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 rounded-bl-xs shadow-2xs'
                }`}
              >
                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
              <span className="text-[9px] text-zinc-400 mt-0.5 px-1">{msg.timestamp}</span>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Composer Footer */}
      <form onSubmit={handleSend} className="p-2 bg-white dark:bg-zinc-800 border-t border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Aa"
          className="flex-1 bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 text-xs px-3 py-1.5 rounded-full outline-hidden focus:ring-1 focus:ring-emerald-500"
        />

        {inputText.trim() ? (
          <button
            type="submit"
            className="p-1.5 text-emerald-600 hover:text-emerald-700 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSendThumb}
            className="p-1.5 text-emerald-600 hover:scale-125 transition-transform cursor-pointer text-base"
            title="Send Like"
          >
            👍
          </button>
        )}
      </form>
    </div>
  );
};

export const MessengerFloatingChat: React.FC = () => {
  const { activeChats, closeChat } = useWantok();

  if (activeChats.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-2 right-2 sm:left-auto sm:right-4 z-50 flex items-end justify-end gap-3 pointer-events-none">
      {activeChats.map((partner, idx) => (
        <div
          key={partner.id}
          className={`pointer-events-auto w-full sm:w-auto ${
            idx < activeChats.length - 1 ? 'hidden sm:block' : 'block'
          }`}
        >
          <SingleChatBox
            partner={partner}
            onClose={() => closeChat(partner.id)}
          />
        </div>
      ))}
    </div>
  );
};
