import React, { useState } from 'react';
import { Category, MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { Star, Plus, Flame, TrendingUp } from 'lucide-react';

interface MenuSectionProps {
  onItemClick: (item: MenuItem) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ onItemClick }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All' | 'Popular'>('All');

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : activeCategory === 'Popular'
        ? MENU_ITEMS.filter(item => item.rating > 4.7)
        : MENU_ITEMS.filter(item => item.category === activeCategory);

  const categories = ['All', 'Popular', ...Object.values(Category)];

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Discover</h2>
          <p className="mt-2 text-4xl leading-8 font-serif font-bold tracking-tight text-gray-900 sm:text-5xl">
            Our Menu
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            A curated selection of dishes designed to tantalize your taste buds.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category | 'All' | 'Popular')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat === 'Popular' && <TrendingUp size={16} />}
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
              <div className="relative h-60 overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-gray-800 shadow-sm">
                    <Star size={12} className="text-yellow-500 fill-current" />
                    {item.rating}
                </div>
                {(item.spicyLevel ?? 0) > 0 && (
                    <div className="absolute top-4 left-4 bg-red-100/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-red-600 shadow-sm" title="Spicy Level">
                        <Flame size={12} className="fill-current" />
                        {item.spicyLevel === 1 ? 'Mild' : item.spicyLevel === 2 ? 'Medium' : 'Hot'}
                    </div>
                )}
                {item.rating > 4.8 && (
                   <div className="absolute bottom-4 left-4 bg-amber-500/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-white shadow-sm">
                      <TrendingUp size={12} /> Bestseller
                   </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 font-serif">{item.name}</h3>
                  <span className="text-xl font-bold text-primary">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1">{item.description}</p>
                <button
                  onClick={() => onItemClick(item)}
                  className="w-full bg-gray-900 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary transition-colors duration-300 font-medium mt-auto"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;