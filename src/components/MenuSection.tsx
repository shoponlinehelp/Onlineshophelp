import React, { useState } from 'react';
import { Search, Sparkles, Phone, MessageCircle, Utensils, Gift, Info } from 'lucide-react';
import { Language, MenuItem } from '../types';
import { MENU_CATEGORIES, SHOP_DETAILS } from '../data/menuData';

interface MenuSectionProps {
  language: Language;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ language }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Collect all menu items
  const allItems: MenuItem[] = MENU_CATEGORIES.flatMap((cat) => cat.items);

  // Filter items based on active category and search query
  const filteredCategories = MENU_CATEGORIES.map((cat) => {
    // If specific tab selected and not matching
    if (selectedCategory !== 'all' && selectedCategory !== cat.id) {
      // Check if it belongs to group
      if (selectedCategory === 'sweets' && cat.id !== 'sweets') return null;
      if (
        selectedCategory === 'pizza' &&
        !['pizza-single', 'pizza-double', 'pizza-paneer', 'pizza-treat', 'pizza-offers'].includes(cat.id)
      )
        return null;
      if (selectedCategory === 'fastfood' && !['burgers', 'sandwiches', 'wraps-sides'].includes(cat.id))
        return null;
      if (selectedCategory === 'chinese' && !['chinese', 'fried-rice'].includes(cat.id)) return null;
      if (selectedCategory === 'beverages' && cat.id !== 'beverages') return null;
      if (selectedCategory === 'breads' && cat.id !== 'breads-pasta') return null;
    }

    // Filter items by search
    if (!searchQuery.trim()) {
      return cat;
    }

    const q = searchQuery.toLowerCase().trim();
    const matchingItems = cat.items.filter(
      (item) =>
        item.nameHi.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );

    if (matchingItems.length === 0) return null;

    return {
      ...cat,
      items: matchingItems,
    };
  }).filter(Boolean);

  return (
    <section id="menu" className="py-12 px-4 bg-amber-50/50">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-100 text-amber-900 rounded-full text-xs md:text-sm font-semibold mb-2">
            <Utensils className="w-4 h-4 text-red-700" />
            <span>{language === 'hi' ? 'हमारा मेन्यू' : 'Our Menu'}</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 font-serif">
            {language === 'hi' ? 'स्वादिष्ट व्यंजनों की सूची' : 'Delicious Menu Items'}
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            {language === 'hi'
              ? 'सभी कीमतें पूर्णतः सटीक हैं • दुकान पर आकर या ऑनलाइन (GPay/UPI)/व्हाट्सएप पर ऑर्डर करें'
              : 'Exact prices listed • Pay via UPI/GPay or call/WhatsApp owner directly'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'मेन्यू में खोजें (जैसे: बतीसा, पिज्जा, चौमीन, बर्गर, पास्ता)...'
                : 'Search menu (e.g. Batisa, Pizza, Chowmein, Burger, Pasta)...'
            }
            className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl text-sm border border-amber-300 focus:outline-none focus:ring-2 focus:ring-red-600 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: 'all', labelHi: 'सभी मेन्यू', labelEn: 'All Items', icon: '✨' },
            { id: 'sweets', labelHi: '🍬 मिठाइयाँ', labelEn: '🍬 Sweets', icon: '🍬' },
            { id: 'pizza', labelHi: '🍕 पिज्जा', labelEn: '🍕 Pizza', icon: '🍕' },
            { id: 'fastfood', labelHi: '🍔 बर्गर & स्नैक्स', labelEn: '🍔 Burgers & Snacks', icon: '🍔' },
            { id: 'chinese', labelHi: '🥡 चौमीन & चाइनीज', labelEn: '🥡 Chowmein & Chinese', icon: '🥡' },
            { id: 'beverages', labelHi: '🥤 शेक्स & कॉफ़ी', labelEn: '🥤 Shakes & Coffee', icon: '🥤' },
            { id: 'breads', labelHi: '🍞 गार्लिक ब्रेड & पास्ता', labelEn: '🍞 Breads & Pasta', icon: '🍞' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold transition shadow-sm ${
                selectedCategory === tab.id
                  ? 'bg-red-800 text-white border-2 border-yellow-400 shadow-md'
                  : 'bg-white text-slate-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              {language === 'hi' ? tab.labelHi : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Packaged Sweets Banner Notice */}
        <div id="sweets" className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 rounded-2xl p-4 md:p-5 text-white shadow-md mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-xl shrink-0">
              <Gift className="w-6 h-6 text-yellow-200" />
            </div>
            <div>
              <h3 className="font-bold text-sm md:text-base">
                {language === 'hi' ? '🎁 ब्रांडेड पैक्ड मिठाइयाँ & गिफ्ट बॉक्स' : '🎁 Branded Packaged Sweets & Gift Boxes'}
              </h3>
              <p className="text-xs text-amber-100 mt-0.5">
                {language === 'hi'
                  ? 'रसगुल्ला, सोन पापड़ी, काजू, बादाम गिरी एवं नमकीन डिब्बे दुकान में उपलब्ध हैं। वैरायटी व मूल्य के लिए संपर्क करें!'
                  : 'Rasgulla, Soan Papdi, Cashews, Almonds & Namkeen gift boxes available in-store! Contact owner for varieties.'}
              </p>
            </div>
          </div>
          <a
            href={SHOP_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-white text-red-900 hover:bg-amber-100 font-bold text-xs md:text-sm rounded-xl shrink-0 transition shadow"
          >
            {language === 'hi' ? 'मालिक से पूछें 💬' : 'Ask Variety 💬'}
          </a>
        </div>

        {/* Menu Items Categories Rendering */}
        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500 border border-amber-200">
            <p className="text-base font-semibold text-slate-700 mb-2">
              {language === 'hi' ? 'कोई व्यंजन नहीं मिला' : 'No items found'}
            </p>
            <p className="text-xs">
              {language === 'hi'
                ? 'कृपया दूसरा नाम खोजें या सीधे मालिक से व्हाट्सएप पर पूछें।'
                : 'Please try searching another term or contact owner directly on WhatsApp.'}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredCategories.map((cat) => {
              if (!cat) return null;
              return (
                <div key={cat.id} className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-amber-200/80">
                  {/* Category Title Header */}
                  <div className="flex items-center justify-between border-b border-amber-100 pb-3 mb-4">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-red-900 font-serif flex items-center gap-2">
                        <span>{language === 'hi' ? cat.titleHi : cat.titleEn}</span>
                      </h3>
                      {(cat.descriptionHi || cat.descriptionEn) && (
                        <p className="text-xs text-amber-800 font-medium mt-0.5">
                          {language === 'hi' ? cat.descriptionHi : cat.descriptionEn}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Grid of Items */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {cat.items.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3.5 rounded-xl border transition flex items-start justify-between gap-3 ${
                          item.isOffer
                            ? 'bg-amber-50/60 border-amber-300'
                            : 'bg-slate-50/50 border-slate-200 hover:border-amber-300 hover:bg-amber-50/30'
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap mb-1">
                            {item.popular && (
                              <span className="px-1.5 py-0.5 bg-red-600 text-white font-bold text-[10px] rounded-md">
                                {language === 'hi' ? 'पसंदीदा' : 'Popular'}
                              </span>
                            )}
                            {item.badgeHi && (
                              <span className="px-1.5 py-0.5 bg-amber-500 text-red-950 font-bold text-[10px] rounded-md">
                                {language === 'hi' ? item.badgeHi : item.badgeEn}
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-800 text-sm leading-snug">
                            {language === 'hi' ? item.nameHi : item.nameEn}
                          </h4>
                        </div>

                        {/* Price Badge */}
                        <div className="text-right shrink-0">
                          <span className="inline-block font-extrabold text-sm md:text-base text-red-800 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
