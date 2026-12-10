import React, { useState, useRef } from 'react';
import { X, Tag, Store, UploadCloud, FolderOpen } from 'lucide-react';
import { useWantok } from '../../context/WantokContext';

const PRESET_LISTING_IMAGES = [
  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80',
];

export const CreateListingModal: React.FC = () => {
  const { isCreateListingOpen, setIsCreateListingOpen, addMarketplaceItem, setActiveTab } = useWantok();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Clothing & Accessories');
  const [condition, setCondition] = useState<'Brand New' | 'Used - Like New' | 'Used - Good' | 'Used - Fair'>('Brand New');
  const [location, setLocation] = useState('Port Moresby');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(PRESET_LISTING_IMAGES[0]);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          setSelectedImage(ev.target.result as string);
          setCustomImageUrl('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isCreateListingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    addMarketplaceItem({
      title,
      price: parseFloat(price) || 0,
      currency: 'PGK',
      category,
      condition,
      location: location || 'Port Moresby',
      description: description || 'No description provided.',
      image: customImageUrl.trim() || selectedImage,
    });

    setIsCreateListingOpen(false);
    setActiveTab('marketplace');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-bold text-base sm:text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-600" />
            <span>Create Item for Sale</span>
          </h3>
          <button
            onClick={() => setIsCreateListingOpen(false)}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3.5 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              placeholder="What are you selling?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Price (PGK Kina) *
              </label>
              <input
                type="number"
                required
                placeholder="100"
                value={price}
                onChange={e => setPrice(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              >
                <option value="Clothing & Accessories">Clothing & Accessories</option>
                <option value="Electronics">Electronics</option>
                <option value="Vehicles">Vehicles</option>
                <option value="Arts & Crafts">Arts & Crafts</option>
                <option value="Food & Groceries">Food & Groceries</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Condition
              </label>
              <select
                value={condition}
                onChange={e => setCondition(e.target.value as any)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              >
                <option value="Brand New">Brand New</option>
                <option value="Used - Like New">Used - Like New</option>
                <option value="Used - Good">Used - Good</option>
                <option value="Used - Fair">Used - Fair</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Boroko, Port Moresby"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm outline-hidden focus:ring-1 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload item photo from device"
          />

          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Item Photo
            </label>

            {/* Current Selected Preview */}
            <div className="relative aspect-video max-h-48 rounded-2xl overflow-hidden bg-black/90 mb-3 border border-zinc-200 dark:border-zinc-700">
              <img
                src={customImageUrl.trim() || selectedImage}
                alt="Item preview"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Upload Button */}
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={e => {
                e.preventDefault();
                setIsDraggingOver(true);
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={e => {
                e.preventDefault();
                setIsDraggingOver(false);
                const file = e.dataTransfer.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = ev => {
                    if (ev.target?.result) {
                      setSelectedImage(ev.target.result as string);
                      setCustomImageUrl('');
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className={`p-3 rounded-2xl border-2 border-dashed text-center cursor-pointer mb-3 transition-colors ${
                isDraggingOver
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60'
                  : 'border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 hover:bg-emerald-50/30'
              }`}
            >
              <UploadCloud className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
                Upload Item Photo from Computer / Phone
              </span>
              <span className="text-[11px] text-zinc-400">
                Click to browse files or drag and drop
              </span>
            </div>

            <div className="text-[11px] text-zinc-500 mb-1.5 font-semibold">Or select sample image:</div>
            <div className="grid grid-cols-6 gap-2 mb-2">
              {PRESET_LISTING_IMAGES.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Preset"
                  onClick={() => {
                    setSelectedImage(src);
                    setCustomImageUrl('');
                  }}
                  className={`aspect-square rounded-xl object-cover cursor-pointer hover:opacity-90 border-2 ${
                    !customImageUrl && selectedImage === src ? 'border-emerald-600 scale-105' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
            <input
              type="text"
              placeholder="Or enter image URL..."
              value={customImageUrl}
              onChange={e => setCustomImageUrl(e.target.value)}
              className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs outline-hidden text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Describe condition, specifications, meetup options..."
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
              Publish Marketplace Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
