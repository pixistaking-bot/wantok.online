import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Globe,
  Users,
  Lock,
  Image as ImageIcon,
  Smile,
  MapPin,
  Tag,
  Palette,
  Check,
  UploadCloud,
  Film,
  Plus,
  FolderOpen,
  Sparkles,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

interface UploadedMedia {
  id: string;
  url: string;
  type: 'image' | 'video';
  name: string;
  size?: string;
}

const GRADIENTS = [
  '',
  'linear-gradient(135deg, #059669 0%, #10b981 50%, #047857 100%)',
  'linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #0f766e 100%)',
  'linear-gradient(135deg, #065f46 0%, #047857 50%, #064e3b 100%)',
  'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #b45309 100%)',
  'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #1d4ed8 100%)',
];

const PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1000&auto=format&fit=crop&q=80',
];

const FEELINGS = [
  { emoji: '🌿', text: 'feeling peaceful' },
  { emoji: '😀', text: 'feeling happy' },
  { emoji: '☕', text: 'enjoying coffee' },
  { emoji: '🏉', text: 'hyped for rugby' },
  { emoji: '🌴', text: 'embracing island vibes' },
  { emoji: '🚀', text: 'celebrating success' },
  { emoji: '🍲', text: 'eating mumu feast' },
];

export const CreatePostModal: React.FC = () => {
  const { currentUser, isCreatePostOpen, setIsCreatePostOpen, createPost } = useWantok();

  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'friends' | 'only_me'>('public');
  const [selectedGradient, setSelectedGradient] = useState('');
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [selectedFeeling, setSelectedFeeling] = useState<{ emoji: string; text: string } | null>(null);
  const [location, setLocation] = useState('');
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [showFeelingsPicker, setShowFeelingsPicker] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showPresetsTab, setShowPresetsTab] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isCreatePostOpen) return null;

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const processFiles = (files: FileList | File[]) => {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        alert(`File "${file.name}" is not a supported image or video.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = event => {
        if (event.target?.result) {
          const isVideo = file.type.startsWith('video/');
          const newMedia: UploadedMedia = {
            id: 'media_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            url: event.target.result as string,
            type: isVideo ? 'video' : 'image',
            name: file.name,
            size: formatFileSize(file.size),
          };
          setUploadedMedia(prev => [...prev, newMedia]);
          setShowPhotoPicker(true);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      // Reset input value so same file can be selected again if needed
      e.target.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleRemoveMedia = (id: string) => {
    setUploadedMedia(prev => prev.filter(m => m.id !== id));
  };

  const handleAddPresetPhoto = (url: string) => {
    const newMedia: UploadedMedia = {
      id: 'media_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      url,
      type: 'image',
      name: 'Pacific community photo',
    };
    setUploadedMedia(prev => [...prev, newMedia]);
  };

  const handleAddUrlPhoto = () => {
    if (!urlInput.trim()) return;
    const isVideo = urlInput.endsWith('.mp4') || urlInput.endsWith('.webm');
    const newMedia: UploadedMedia = {
      id: 'media_' + Date.now(),
      url: urlInput.trim(),
      type: isVideo ? 'video' : 'image',
      name: 'Web media',
    };
    setUploadedMedia(prev => [...prev, newMedia]);
    setUrlInput('');
  };

  const openFileBrowser = () => {
    fileInputRef.current?.click();
  };

  const handlePublish = () => {
    if (!content.trim() && uploadedMedia.length === 0) return;

    const imageUrls = uploadedMedia.map(m => m.url);
    const firstVideo = uploadedMedia.find(m => m.type === 'video')?.url;

    createPost({
      content,
      privacy,
      images: imageUrls.length > 0 ? imageUrls : undefined,
      gradientBg: selectedGradient || undefined,
      feeling: selectedFeeling || undefined,
      location: location || undefined,
    });

    // Reset and close
    setContent('');
    setUploadedMedia([]);
    setSelectedGradient('');
    setSelectedFeeling(null);
    setLocation('');
    setShowPhotoPicker(false);
    setShowFeelingsPicker(false);
    setShowLocationPicker(false);
    setIsCreatePostOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
        {/* Hidden Native File Input for device file access */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={handleFileInputChange}
          className="hidden"
          aria-label="Upload photos and videos from your device"
        />

        {/* Header */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between relative">
          <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 w-full text-center">
            Create Post
          </h3>
          <button
            onClick={() => setIsCreatePostOpen(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Author & Privacy Selector */}
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-emerald-600"
            />
            <div>
              <div className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                {currentUser.name}
              </div>

              {/* Privacy Dropdown Pill */}
              <div className="flex items-center gap-1.5 mt-0.5">
                <select
                  value={privacy}
                  onChange={e => setPrivacy(e.target.value as any)}
                  className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold py-0.5 px-2 rounded-md outline-hidden border border-zinc-200 dark:border-zinc-700 cursor-pointer"
                >
                  <option value="public">🌐 Public</option>
                  <option value="friends">👥 Friends</option>
                  <option value="only_me">🔒 Only Me</option>
                </select>

                {selectedFeeling && (
                  <span className="text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <span>{selectedFeeling.emoji}</span>
                    <span>{selectedFeeling.text}</span>
                    <button
                      onClick={() => setSelectedFeeling(null)}
                      className="ml-1 text-zinc-400 hover:text-zinc-600"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Text input area (or styled colored text background) */}
          {selectedGradient && uploadedMedia.length === 0 ? (
            <div
              className="rounded-2xl p-6 min-h-44 flex items-center justify-center transition-all"
              style={{ background: selectedGradient }}
            >
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full bg-transparent border-none outline-hidden text-center text-white placeholder-white/80 font-black text-xl resize-none"
                rows={4}
                autoFocus
              />
            </div>
          ) : (
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
              className="w-full bg-transparent border-none outline-hidden text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 resize-none min-h-24"
              autoFocus
            />
          )}

          {/* Color Gradient Picker Row (only if no media attached) */}
          {uploadedMedia.length === 0 && (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                <Palette className="w-3.5 h-3.5" /> Background:
              </span>
              <div className="flex items-center gap-1.5">
                {GRADIENTS.map((grad, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedGradient(grad)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      selectedGradient === grad ? 'scale-125 border-emerald-500' : 'border-zinc-300 dark:border-zinc-700'
                    }`}
                    style={{ background: grad || '#e5e7eb' }}
                    title={grad ? 'Color theme' : 'Plain'}
                  />
                ))}
              </div>
            </div>
          )}

          {/* MEDIA UPLOAD AREA (Device File Access, Drag & Drop, Previews) */}
          {(showPhotoPicker || uploadedMedia.length > 0) && (
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                  <FolderOpen className="w-4 h-4 text-emerald-600" />
                  <span>Attach Media Files</span>
                </span>
                <button
                  onClick={() => {
                    setShowPhotoPicker(false);
                    if (uploadedMedia.length === 0) setSelectedGradient('');
                  }}
                  className="text-zinc-400 hover:text-zinc-600 text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* UPLOADED MEDIA GRID PREVIEW */}
              {uploadedMedia.length > 0 ? (
                <div className="space-y-3">
                  <div
                    className={`grid gap-2 ${
                      uploadedMedia.length === 1
                        ? 'grid-cols-1'
                        : uploadedMedia.length === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-3'
                    }`}
                  >
                    {uploadedMedia.map((media, idx) => (
                      <div
                        key={media.id}
                        className="relative group rounded-xl overflow-hidden bg-black/80 aspect-square border border-zinc-200 dark:border-zinc-700"
                      >
                        {media.type === 'video' ? (
                          <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                            <video
                              src={media.url}
                              className="w-full h-full object-cover"
                              muted
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <Film className="w-8 h-8 text-white opacity-80" />
                            </div>
                          </div>
                        ) : (
                          <img
                            src={media.url}
                            alt={media.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        )}

                        {/* Remove Button */}
                        <button
                          type="button"
                          onClick={() => handleRemoveMedia(media.id)}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-110"
                          title="Remove media"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        {/* File Name Tag */}
                        <span className="absolute bottom-1 left-1 right-1 bg-black/60 text-white text-[10px] truncate px-1.5 py-0.5 rounded-md pointer-events-none">
                          {media.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Add More Files Button Row */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-zinc-500">
                      {uploadedMedia.length} {uploadedMedia.length === 1 ? 'file' : 'files'} attached
                    </span>
                    <button
                      type="button"
                      onClick={openFileBrowser}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add More Photos/Videos</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* ACCESSIBLE DRAG & DROP / FILE ACCESS DROPZONE */
                <div
                  role="button"
                  tabIndex={0}
                  onClick={openFileBrowser}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openFileBrowser();
                    }
                  }}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`p-6 sm:p-8 rounded-2xl border-2 border-dashed text-center transition-all cursor-pointer select-none ${
                    isDraggingOver
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 scale-[1.01]'
                      : 'border-zinc-300 dark:border-zinc-700 hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20'
                  }`}
                  aria-label="Upload photos and videos from your device"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-xs">
                    <UploadCloud className="w-7 h-7" />
                  </div>

                  <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-1">
                    Add Photos and Videos from Device
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                    Drag and drop photos or videos here, or click to browse files
                  </p>

                  <div className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors">
                    <FolderOpen className="w-4 h-4" />
                    <span>Select Files from Computer / Phone</span>
                  </div>

                  <div className="text-[11px] text-zinc-400 mt-3">
                    Supports JPG, PNG, GIF, WebP, MP4, MOV, WebM (Multiple files supported)
                  </div>
                </div>
              )}

              {/* Collapsible presets or URL option */}
              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700">
                <button
                  type="button"
                  onClick={() => setShowPresetsTab(!showPresetsTab)}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{showPresetsTab ? 'Hide community sample photos' : 'Or choose from sample community photos / URL'}</span>
                </button>

                {showPresetsTab && (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Paste image or video URL (https://...)"
                        value={urlInput}
                        onChange={e => setUrlInput(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
                      />
                      <button
                        type="button"
                        onClick={handleAddUrlPhoto}
                        className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        Add URL
                      </button>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5">
                      {PRESET_PHOTOS.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt="Preset"
                          onClick={() => handleAddPresetPhoto(src)}
                          className="aspect-square rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-emerald-600"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Feeling Picker */}
          {showFeelingsPicker && (
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700 space-y-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">How are you feeling?</span>
              <div className="grid grid-cols-2 gap-1.5">
                {FEELINGS.map(f => (
                  <button
                    key={f.text}
                    onClick={() => {
                      setSelectedFeeling(f);
                      setShowFeelingsPicker(false);
                    }}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:bg-emerald-50 text-xs text-left cursor-pointer"
                  >
                    <span className="text-base">{f.emoji}</span>
                    <span>{f.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Location Picker */}
          {showLocationPicker && (
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700 space-y-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Where are you?</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Port Moresby, Goroka, Kokopo Beach..."
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  onClick={() => setShowLocationPicker(false)}
                  className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Set
                </button>
              </div>
            </div>
          )}

          {/* Add to your post bar */}
          <div className="border border-zinc-200 dark:border-zinc-700 rounded-2xl p-3 flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Add to your post
            </span>
            <div className="flex items-center gap-1">
              {/* Photo / Video Button - Opens File Browser directly */}
              <button
                type="button"
                onClick={() => {
                  setShowPhotoPicker(true);
                  if (uploadedMedia.length === 0) {
                    openFileBrowser();
                  }
                }}
                className={`p-2 rounded-full cursor-pointer transition-colors ${
                  showPhotoPicker || uploadedMedia.length > 0
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-emerald-500'
                }`}
                title="Upload Photo / Video from device"
                aria-label="Upload photo or video from device"
              >
                <ImageIcon className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setShowFeelingsPicker(!showFeelingsPicker)}
                className={`p-2 rounded-full cursor-pointer transition-colors ${
                  showFeelingsPicker ? 'bg-amber-100 text-amber-600' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-amber-500'
                }`}
                title="Feeling/activity"
                aria-label="Feeling or activity"
              >
                <Smile className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setShowLocationPicker(!showLocationPicker)}
                className={`p-2 rounded-full cursor-pointer transition-colors ${
                  showLocationPicker ? 'bg-rose-100 text-rose-600' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-rose-500'
                }`}
                title="Check-in location"
                aria-label="Check-in location"
              >
                <MapPin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Submit Button */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <button
            onClick={handlePublish}
            disabled={!content.trim() && uploadedMedia.length === 0}
            className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all shadow-xs cursor-pointer ${
              content.trim() || uploadedMedia.length > 0
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
            }`}
          >
            Post to Wantok {uploadedMedia.length > 0 ? `(${uploadedMedia.length} media attached)` : ''}
          </button>
        </div>
      </div>
    </div>
  );
};
