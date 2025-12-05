import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Flame, Check, FileText, ChevronRight } from 'lucide-react';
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
  const [instructions, setInstructions] = useState('');

  // Reset state when item changes or modal opens
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSize(item.sizes ? item.sizes[0] : undefined);
      setSelectedAddons([]);
      // Default spice level based on item data or 'Medium'
      const defaultSpice = item.spicyLevel === 1 ? 'Mild' : item.spicyLevel === 3 ? 'Hot' : 'Medium';
      setSpiceLevel(defaultSpice);
      setInstructions('');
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
    const sanitizedInstructions = instructions.trim();
    // Create unique ID based on all customizations
    const cartId = `${item.id}-${selectedSize?.name || 'default'}-${selectedAddons.map(a => a.name).sort().join(',')}-${spiceLevel}-${sanitizedInstructions}`;
    
    const cartItem: CartItem = {
      ...item,
      cartId,
      quantity,
      selectedSize,
      selectedAddons,
      selectedSpiceLevel: item.customizableSpiceLevel ? spiceLevel : undefined,
      instructions: sanitizedInstructions || undefined,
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
      <div className="relative z-10 bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-slide-up">
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-64 shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
          >
            <X size={24} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
            <h2 className="text-3xl font-serif font-bold text-white relative z-10">{item.name}</h2>
            <p className="text-gray-200 text-sm mt-1 line-clamp-1 relative z-10">{item.description}</p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 sm:space-y-8 bg-gray-50">
          
          {/* Size Selection */}
          {item.sizes && item.sizes.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                Select Size <span className="text-xs font-normal text-gray-500 normal-case">(Required)</span>
              </h3>
              <div className="space-y-3">
                {item.sizes.map((size) => (
                  <label 
                    key={size.name} 
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all active:scale-[0.98] ${
                      selectedSize?.name === size.name 
                        ? 'border-primary bg-orange-50 shadow-md' 
                        : 'border-gray-200 bg-white hover:border-orange-200 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedSize?.name === size.name ? 'border-primary' : 'border-gray-300'
                      }`}>
                         {selectedSize?.name === size.name && <div className="w-3 h-3 rounded-full bg-primary" />}
                      </div>
                      <span className={`font-medium ${selectedSize?.name === size.name ? 'text-gray-900' : 'text-gray-700'}`}>
                        {size.name}
                      </span>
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
                    className={`py-3 rounded-xl border-2 text-sm font-bold transition-all active:scale-95 ${
                      spiceLevel === level
                        ? 'bg-red-500 text-white border-red-500 shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-500'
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
                      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all active:scale-[0.98] ${
                        isSelected
                          ? 'border-primary bg-orange-50 shadow-md' 
                          : 'border-gray-200 bg-white hover:border-orange-200 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-primary border-primary text-white' : 'border-gray-300 bg-white'
                        }`}>
                          {isSelected && <Check size={16} strokeWidth={3} />}
                        </div>
                        <span className={`font-medium ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                          {addon.name}
                        </span>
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

          {/* Special Instructions */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <FileText size={16} /> Special Instructions
            </h3>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Any special requests? (e.g. No onions, extra sauce...)"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none text-sm min-h-[80px]"
            />
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-white border-t border-gray-100 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-30 relative">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
             {/* Quantity */}
             <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2 w-full sm:w-auto justify-between border border-gray-200">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-gray-50 shadow-sm transition-colors active:scale-90"
                >
                  <Minus size={18} />
                </button>
                <span className="font-bold text-xl w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-gray-50 shadow-sm transition-colors active:scale-90"
                >
                  <Plus size={18} />
                </button>
             </div>

             {/* Add Button */}
             <button
              onClick={handleAddToCart}
              className="flex-1 w-full bg-primary text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-500/30 flex justify-between items-center active:scale-[0.99]"
             >
                <span className="flex items-center gap-2">Add to Order <ChevronRight size={20} /></span>
                <span>${currentTotal.toFixed(2)}</span>
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;