import React, { useState } from 'react';
import { X, Users, Lock, Globe } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

const PRESET_GROUP_COVERS = [
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&auto=format&fit=crop&q=80',
];

export const CreateGroupModal: React.FC = () => {
  const { isCreateGroupOpen, setIsCreateGroupOpen, createGroup, setActiveTab } = useWantok();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Community & Culture');
  const [isPrivate, setIsPrivate] = useState(false);
  const [description, setDescription] = useState('');
  const [selectedCover, setSelectedCover] = useState(PRESET_GROUP_COVERS[0]);

  if (!isCreateGroupOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    createGroup({
      name,
      category,
      isPrivate,
      description: description || 'Welcome to our Wantok community group.',
      coverPhoto: selectedCover,
    });

    setIsCreateGroupOpen(false);
    setActiveTab('groups');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-bold text-base sm:text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            <span>Create New Wantok Group</span>
          </h3>
          <button
            onClick={() => setIsCreateGroupOpen(false)}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Group Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Melanesian Digital Innovators"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              >
                <option value="Community & Culture">Community & Culture</option>
                <option value="Science & Technology">Science & Technology</option>
                <option value="Buy & Sell">Buy & Sell</option>
                <option value="Sports & Fitness">Sports & Fitness</option>
                <option value="Food & Culinary">Food & Culinary</option>
                <option value="Arts & Crafts">Arts & Crafts</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Privacy
              </label>
              <select
                value={isPrivate ? 'private' : 'public'}
                onChange={e => setIsPrivate(e.target.value === 'private')}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              >
                <option value="public">🌐 Public (Anyone can view)</option>
                <option value="private">🔒 Private (Members only)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Cover Image
            </label>
            <div className="grid grid-cols-5 gap-2">
              {PRESET_GROUP_COVERS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Cover option"
                  onClick={() => setSelectedCover(src)}
                  className={`aspect-video rounded-xl object-cover cursor-pointer hover:opacity-90 border-2 ${
                    selectedCover === src ? 'border-emerald-600 scale-105' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Group Description
            </label>
            <textarea
              rows={3}
              placeholder="What is the purpose of this group?"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100 resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md cursor-pointer transition-colors"
            >
              Create Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
