import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Flame, Check } from 'lucide-react';
import { MenuItem, SizeOption, AddonOption, CartItem } from '../types';

interface ProductModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ item, isOpen, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<SizeOption | undefined>(undefined);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [spiceLevel, setSpiceLevel] = useState<string>('Medium');

  // Reset state when item changes or modal opens
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSize(item.sizes ? item.sizes[0] : undefined);
      setSelectedAddons([]);
      // Default spice level based on item data or 'Medium'
      const defaultSpice = item.spicyLevel === 1 ? 'Mild' : item.spicyLevel === 3 ? 'Hot' : 'Medium';
      setSpiceLevel(defaultSpice);
    }
  }, [item, isOpen]);

  if (!isOpen || !item) return null;

  const toggleAddon = (addon: AddonOption) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.name === addon.name);
      if (exists) {
        return prev.filter(a => a.name !== addon.name);
      } else {
        return [...prev, addon];
      }
    });
  };

  const calculateTotal = () => {
    let total = item.price;
    if (selectedSize) total += selectedSize.price;
    selectedAddons.forEach(addon => total += addon.price);
    return total;
  };

  const handleAddToCart = () => {
    const finalPrice = calculateTotal();
    const cartId = `${item.id}-${selectedSize?.name || 'default'}-${selectedAddons.map(a => a.name).sort().join(',')}-${spiceLevel}`;
    
    const cartItem: CartItem = {
      ...item,
      cartId,
      quantity,
      selectedSize,
      selectedAddons,
      selectedSpiceLevel: item.customizableSpiceLevel ? spiceLevel : undefined,
      finalPrice
    };

    onAddToCart(cartItem);
    onClose();
  };

  const currentTotal = calculateTotal() * quantity;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-slide-up">
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-64 shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
          >
            <X size={24} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
            <h2 className="text-3xl font-serif font-bold text-white">{item.name}</h2>
            <p className="text-gray-200 text-sm mt-1 line-clamp-1">{item.description}</p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-gray-50">
          
          {/* Size Selection */}
          {item.sizes && item.sizes.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Select Size</h3>
              <div className="space-y-3">
                {item.sizes.map((size) => (
                  <label 
                    key={size.name} 
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedSize?.name === size.name 
                        ? 'border-primary bg-orange-50' 
                        : 'border-white bg-white hover:border-orange-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedSize?.name === size.name ? 'border-primary' : 'border-gray-300'
                      }`}>
                         {selectedSize?.name === size.name && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                      <span className="font-medium text-gray-700">{size.name}</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {size.price === 0 ? 'Base Price' : `+$${size.price.toFixed(2)}`}
                    </span>
                    <input 
                      type="radio" 
                      name="size" 
                      className="hidden" 
                      checked={selectedSize?.name === size.name}
                      onChange={() => setSelectedSize(size)}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Spice Level Modifier */}
          {item.customizableSpiceLevel && (
            <div>
               <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                 Spice Level <Flame size={16} className="text-red-500" />
               </h3>
               <div className="grid grid-cols-3 gap-3">
                 {['Mild', 'Medium', 'Hot'].map((level) => (
                   <button
                    key={level}
                    onClick={() => setSpiceLevel(level)}
                    className={`py-3 rounded-xl border text-sm font-bold transition-all ${
                      spiceLevel === level
                        ? 'bg-red-500 text-white border-red-500 shadow-md transform scale-105'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-red-300'
                    }`}
                   >
                     {level}
                   </button>
                 ))}
               </div>
            </div>
          )}

          {/* Add-ons */}
          {item.addons && item.addons.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Add-ons</h3>
              <div className="space-y-3">
                {item.addons.map((addon) => {
                  const isSelected = selectedAddons.some(a => a.name === addon.name);
                  return (
                    <label 
                      key={addon.name} 
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary bg-orange-50 shadow-sm' 
                          : 'border-transparent bg-white shadow-sm hover:border-orange-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-primary border-primary text-white' : 'border-gray-300'
                        }`}>
                          {isSelected && <Check size={14} />}
                        </div>
                        <span className="font-medium text-gray-700">{addon.name}</span>
                      </div>
                      <span className="text-gray-600 font-medium">
                        +${addon.price.toFixed(2)}
                      </span>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={isSelected}
                        onChange={() => toggleAddon(addon)}
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-10">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
             {/* Quantity */}
             <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2 w-full sm:w-auto justify-between">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-gray-200 shadow-sm transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-bold text-lg w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-8 h-8 rounded-full bg-white text-primary flex items-center justify-center hover:bg-gray-200 shadow-sm transition-colors"
                >
                  <Plus size={16} />
                </button>
             </div>

             {/* Add Button */}
             <button
              onClick={handleAddToCart}
              className="flex-1 w-full bg-primary text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-500/30 flex justify-between items-center"
             >
                <span>Add to Order</span>
                <span>${currentTotal.toFixed(2)}</span>
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;
