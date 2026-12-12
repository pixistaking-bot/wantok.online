import React, { useState } from 'react';
import {
  Plus,
  Search,
  MapPin,
  Tag,
  Car,
  Home,
  Smartphone,
  Shirt,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  X,
  Share2,
  CheckCircle,
} from 'lucide-react';
import { useWantok } from '../../context/WantokContext';
import { MarketplaceItem } from '../../types';

export const MarketplaceView: React.FC = () => {
  const { marketplaceItems, setIsCreateListingOpen, openChat } = useWantok();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState('');
  const [activeItemModal, setActiveItemModal] = useState<MarketplaceItem | null>(null);

  const categories = [
    { label: 'All', icon: ShoppingBag },
    { label: 'Electronics', icon: Smartphone },
    { label: 'Vehicles', icon: Car },
    { label: 'Clothing & Accessories', icon: Shirt },
    { label: 'Arts & Crafts', icon: Sparkles },
    { label: 'Food & Groceries', icon: Tag },
  ];

  const filteredItems = marketplaceItems.filter(item => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      !searchFilter ||
      item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.location.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="w-full max-w-6xl mx-auto py-6 px-3 sm:px-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
              Wantok <span className="text-emerald-600 dark:text-emerald-400">Marketplace</span>
            </h1>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              Verified Local
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Port Moresby & National Shipping · Within 100 km</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Search bar inside marketplace */}
          <div className="relative flex-1 min-w-[180px] md:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Marketplace..."
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Create Listing Button */}
          <button
            onClick={() => setIsCreateListingOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs sm:text-sm font-bold shadow-md cursor-pointer transition-all hover:scale-105 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Listing</span>
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {categories.map(cat => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.label;
          return (
            <button
              key={cat.label}
              onClick={() => setSelectedCategory(cat.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveItemModal(item)}
              className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 px-2.5 py-1 bg-black/75 backdrop-blur-xs text-white font-extrabold text-sm rounded-lg">
                  {item.currency} {item.price.toLocaleString()}
                </span>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                  <span className="truncate max-w-[70%]">{item.location}</span>
                  <span>{item.postedDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center my-6">
          <p className="text-zinc-500 text-sm">No items found matching your criteria.</p>
        </div>
      )}

      {/* ITEM DETAILS MODAL */}
      {activeItemModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                {activeItemModal.category}
              </span>
              <button
                onClick={() => setActiveItemModal(null)}
                className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto max-h-[80vh] space-y-4">
              <div className="rounded-2xl overflow-hidden max-h-80 bg-black flex items-center justify-center">
                <img
                  src={activeItemModal.image}
                  alt={activeItemModal.title}
                  className="max-h-80 w-auto object-contain"
                />
              </div>

              <div>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                  {activeItemModal.currency} {activeItemModal.price.toLocaleString()}
                </div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                  {activeItemModal.title}
                </h2>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                  <span>Posted in {activeItemModal.location}</span>
                  <span>·</span>
                  <span>{activeItemModal.postedDate}</span>
                </div>
              </div>

              <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl space-y-1">
                <div className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Condition</div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400">
                  {activeItemModal.condition}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  Description
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                  {activeItemModal.description}
                </p>
              </div>

              {/* Seller details card */}
              <div className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={activeItemModal.seller.avatar}
                    alt={activeItemModal.seller.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-emerald-600"
                  />
                  <div>
                    <h5 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {activeItemModal.seller.name}
                    </h5>
                    <span className="text-xs text-zinc-500">
                      {activeItemModal.seller.location}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    openChat(activeItemModal.seller);
                    setActiveItemModal(null);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold cursor-pointer transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message Seller</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
