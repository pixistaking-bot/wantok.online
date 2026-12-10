import React, { useState, useRef } from 'react';
import { X, Camera, Image, User, UploadCloud, FolderOpen } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80',
];

const COVER_OPTIONS = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1470246973918-29a93221c455?w=1200&auto=format&fit=crop&q=80',
];

export const EditProfileModal: React.FC = () => {
  const { currentUser, isEditProfileOpen, setIsEditProfileOpen, updateCurrentUser } = useWantok();

  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [coverPhoto, setCoverPhoto] = useState(currentUser.coverPhoto);
  const [location, setLocation] = useState(currentUser.location);
  const [workplace, setWorkplace] = useState(currentUser.workplace || '');
  const [education, setEducation] = useState(currentUser.education || '');
  const [relationship, setRelationship] = useState(currentUser.relationship || '');

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) setAvatar(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) setCoverPhoto(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isEditProfileOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      name,
      bio,
      avatar,
      coverPhoto,
      location,
      workplace,
      education,
      relationship,
    });
    setIsEditProfileOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-bold text-base sm:text-lg text-zinc-900 dark:text-zinc-100">
            Edit Profile
          </h3>
          <button
            onClick={() => setIsEditProfileOpen(false)}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Profile Picture */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Profile Picture</span>
            </div>
            {/* Hidden Avatar File Input */}
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarFile}
              className="hidden"
              aria-label="Upload profile picture from device"
            />

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative shrink-0">
                <img
                  src={avatar}
                  alt="Current avatar"
                  className="w-16 h-16 rounded-full object-cover border-2 border-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 p-1 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 cursor-pointer"
                  title="Upload avatar from device"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 w-full space-y-2">
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="w-full py-1.5 px-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 rounded-xl text-xs font-bold text-zinc-700 dark:text-zinc-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <UploadCloud className="w-4 h-4 text-emerald-600" />
                  <span>Upload Picture from Computer / Phone</span>
                </button>

                <div className="grid grid-cols-6 gap-1.5">
                  {AVATAR_OPTIONS.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Option"
                      onClick={() => setAvatar(src)}
                      className={`aspect-square rounded-full object-cover cursor-pointer hover:opacity-80 border-2 ${
                        avatar === src ? 'border-emerald-600 scale-105' : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <hr className="border-zinc-100 dark:border-zinc-800" />

          {/* Cover Photo */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Cover Photo</span>
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload from device</span>
              </button>
            </div>

            {/* Hidden Cover File Input */}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverFile}
              className="hidden"
              aria-label="Upload cover photo from device"
            />

            <div
              onClick={() => coverInputRef.current?.click()}
              className="h-28 rounded-xl overflow-hidden mb-2 bg-zinc-100 dark:bg-zinc-800 relative group cursor-pointer border border-zinc-200 dark:border-zinc-700"
            >
              <img src={coverPhoto} alt="Cover" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity gap-1.5">
                <Camera className="w-4 h-4" />
                <span>Change Cover Photo</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {COVER_OPTIONS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Option"
                  onClick={() => setCoverPhoto(src)}
                  className={`h-12 rounded-lg object-cover cursor-pointer hover:opacity-80 border-2 ${
                    coverPhoto === src ? 'border-emerald-600' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          <hr className="border-zinc-100 dark:border-zinc-800" />

          {/* Name & Bio */}
          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Bio
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100 resize-none"
            />
          </div>

          {/* Location & Work */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Workplace
              </label>
              <input
                type="text"
                value={workplace}
                onChange={e => setWorkplace(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Education
              </label>
              <input
                type="text"
                value={education}
                onChange={e => setEducation(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Relationship Status
              </label>
              <input
                type="text"
                value={relationship}
                onChange={e => setRelationship(e.target.value)}
                placeholder="In a relationship..."
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md cursor-pointer transition-colors"
            >
              Save Profile Updates
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
