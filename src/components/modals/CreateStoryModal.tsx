import React, { useState, useRef } from 'react';
import { X, Image as ImageIcon, Sparkles, UploadCloud, FolderOpen } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

const PRESET_STORY_IMAGES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80',
];

export const CreateStoryModal: React.FC = () => {
  const { isCreateStoryOpen, setIsCreateStoryOpen, createStory } = useWantok();
  const [selectedImg, setSelectedImg] = useState(PRESET_STORY_IMAGES[0]);
  const [caption, setCaption] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isCreateStoryOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          setSelectedImg(ev.target.result as string);
          setCustomUrl('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          setSelectedImg(ev.target.result as string);
          setCustomUrl('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleShareStory = () => {
    const finalImg = customUrl.trim() || selectedImg;
    if (!finalImg) return;
    createStory(finalImg, caption.trim() || undefined);
    setIsCreateStoryOpen(false);
    setCaption('');
    setCustomUrl('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Create a Story</h3>
          <button
            onClick={() => setIsCreateStoryOpen(false)}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Story Preview */}
          <div className="relative aspect-9/14 max-h-72 mx-auto rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shadow-md">
            <img
              src={customUrl.trim() || selectedImg}
              alt="Story Preview"
              className="w-full h-full object-cover"
            />
            {caption && (
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-xs text-white p-2 rounded-xl text-center text-xs font-semibold">
                {caption}
              </div>
            )}
          </div>

          {/* Caption Input */}
          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Text Caption
            </label>
            <input
              type="text"
              placeholder="Start typing your story caption..."
              value={caption}
              onChange={e => setCaption(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload story media from device"
          />

          {/* Device Upload Button / Drop Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={e => {
              e.preventDefault();
              setIsDraggingOver(true);
            }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={handleDrop}
            className={`p-3 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-colors ${
              isDraggingOver
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60'
                : 'border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 hover:bg-emerald-50/30'
            }`}
          >
            <UploadCloud className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
              Upload from Computer / Phone
            </span>
            <span className="text-[11px] text-zinc-400">
              Click to browse your photos or drag and drop
            </span>
          </div>

          {/* Choose Background */}
          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1.5">
              Or Select Sample Story Visual
            </label>
            <div className="grid grid-cols-6 gap-2">
              {PRESET_STORY_IMAGES.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Preset"
                  onClick={() => {
                    setSelectedImg(src);
                    setCustomUrl('');
                  }}
                  className={`aspect-square rounded-xl object-cover cursor-pointer hover:opacity-90 border-2 ${
                    !customUrl && selectedImg === src ? 'border-emerald-600 scale-105' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Custom image URL input */}
          <div>
            <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
              Or paste image URL
            </label>
            <input
              type="text"
              placeholder="https://..."
              value={customUrl}
              onChange={e => setCustomUrl(e.target.value)}
              className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <button
            onClick={handleShareStory}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md cursor-pointer transition-colors"
          >
            Share to Story
          </button>
        </div>
      </div>
    </div>
  );
};
