import React, { useState } from 'react';
import { X, Plus, Minus, Check, Sparkles, ChefHat } from 'lucide-react';

export const FoodCustomizerModal = ({ isOpen, onClose, food, restaurant, onAddToCart }) => {
  if (!isOpen || !food) return null;

  const [portion, setPortion] = useState('Regular');
  const [spiceLevel, setSpiceLevel] = useState('Medium');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  const portionOptions = [
    { name: 'Regular (Serves 1-2)', priceDelta: 0 },
    { name: 'Large / Jumbo (Serves 2-3)', priceDelta: 120 },
  ];

  const spiceOptions = ['Mild & Fragrant', 'Medium Spice (Chef Special)', 'Extra Fiery 🌶️'];

  const addonOptions = food.isVeg
    ? [
        { id: 'add_1', name: 'Extra Mint Raita & Salad Cup', price: 35 },
        { id: 'add_2', name: 'Roasted Masala Papad (2 Pcs)', price: 25 },
        { id: 'add_3', name: 'Extra Malai Paneer Cubes (4 Pcs)', price: 65 },
        { id: 'add_4', name: 'Melted Mozzarella Cheese Layer', price: 50 },
      ]
    : [
        { id: 'add_1', name: 'Extra Hyderabadi Mirchi Ka Salan', price: 40 },
        { id: 'add_2', name: 'Creamy Boondi Raita Bowl', price: 35 },
        { id: 'add_3', name: 'Extra Tandoori Chicken Tikka (2 Pcs)', price: 85 },
        { id: 'add_4', name: 'Boiled Egg (2 Pcs)', price: 30 },
      ];

  const handleToggleAddon = (addon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  // Dynamic price calculation
  const portionDelta = portionOptions.find((p) => p.name === portion)?.priceDelta || 0;
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = food.price + portionDelta + addonsTotal;
  const grandTotal = unitPrice * quantity;

  const handleConfirm = () => {
    const customizedItem = {
      ...food,
      name: `${food.name} (${portion.split(' ')[0]})`,
      price: unitPrice,
      customizations: {
        portion,
        spiceLevel,
        addons: selectedAddons.map((a) => a.name),
        instructions,
      },
      instructions: [
        `Portion: ${portion.split(' ')[0]}`,
        `Spice: ${spiceLevel.split(' ')[0]}`,
        selectedAddons.length > 0 ? `Addons: ${selectedAddons.map((a) => a.name).join(', ')}` : '',
        instructions ? `Note: "${instructions}"` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    };

    onAddToCart(customizedItem, restaurant, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-cream-50">
          <div className="flex items-center gap-3">
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center bg-white ${
                food.isVeg ? 'border-emerald-600' : 'border-red-600'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${food.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
            </span>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">{food.name}</h3>
              <p className="text-xs text-brand-600 font-bold">Base Price: ₹{food.price}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
          {/* Portion Size */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
                Choose Portion Size <span className="text-red-500">*</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Required</span>
            </div>
            <div className="space-y-2">
              {portionOptions.map((opt) => (
                <label
                  key={opt.name}
                  onClick={() => setPortion(opt.name)}
                  className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition ${
                    portion === opt.name
                      ? 'border-brand-500 bg-brand-50/50 ring-1 ring-brand-500'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        portion === opt.name ? 'border-brand-500' : 'border-slate-300'
                      }`}
                    >
                      {portion === opt.name && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                    </div>
                    <span className="font-bold text-slate-800">{opt.name}</span>
                  </div>
                  <span className="font-black text-slate-700">
                    {opt.priceDelta === 0 ? 'Included' : `+₹${opt.priceDelta}`}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Spice Level */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
                Spice Level Preference
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Select 1</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {spiceOptions.map((sp) => (
                <button
                  type="button"
                  key={sp}
                  onClick={() => setSpiceLevel(sp)}
                  className={`p-2.5 rounded-xl border text-center transition font-bold ${
                    spiceLevel === sp
                      ? 'border-brand-500 bg-brand-50 text-brand-600'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          {/* Extra Addons */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
                Recommended Accompaniments & Add-ons
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Optional</span>
            </div>
            <div className="space-y-2">
              {addonOptions.map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <label
                    key={addon.id}
                    onClick={() => handleToggleAddon(addon)}
                    className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isSelected ? 'bg-brand-500 border-brand-500 text-white' : 'border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="font-bold text-slate-800">{addon.name}</span>
                    </div>
                    <span className="font-black text-slate-700">+₹{addon.price}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Special Cooking Instructions */}
          <div>
            <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] block mb-2">
              Cooking / Packaging Instructions
            </span>
            <input
              type="text"
              placeholder="e.g. Less oil, pack raita separately, extra tissue & cutlery..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-brand-500 bg-slate-50 focus:bg-white"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-white flex items-center justify-between gap-4">
          {/* Quantity Controls */}
          <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white text-slate-600 transition"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-black text-sm text-slate-900">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white text-slate-600 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            className="flex-1 py-3 px-5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs sm:text-sm flex items-center justify-between transition shadow-lg shadow-brand-500/30"
          >
            <span>Add Item to Cart</span>
            <span>₹{grandTotal}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
