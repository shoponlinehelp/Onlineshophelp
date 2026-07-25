import React from 'react';
import { Heart, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  return (
    <footer className="bg-red-950 text-amber-100/90 pt-10 pb-6 px-4 border-t-4 border-yellow-500/80">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center">
          <img
            src="/logo.jpg"
            alt={SHOP_DETAILS.nameEn}
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-2xl object-contain bg-red-900 p-1 border-2 border-yellow-400 mb-2 shadow-lg"
          />
          <h3 className="text-xl font-bold font-serif text-amber-200">
            {language === 'hi' ? SHOP_DETAILS.nameHi : SHOP_DETAILS.nameEn}
          </h3>
          <p className="text-xs text-amber-200/80 mt-1 max-w-md">
            {language === 'hi' ? SHOP_DETAILS.addressHi : SHOP_DETAILS.addressEn}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-amber-200/90">
          <a href="#hero" className="hover:text-yellow-300 transition">
            {language === 'hi' ? 'होम' : 'Home'}
          </a>
          <span>•</span>
          <a href="#about" className="hover:text-yellow-300 transition">
            {language === 'hi' ? 'दुकान' : 'About'}
          </a>
          <span>•</span>
          <a href="#menu" className="hover:text-yellow-300 transition">
            {language === 'hi' ? 'मेन्यू' : 'Menu'}
          </a>
          <span>•</span>
          <a href="#contact" className="hover:text-yellow-300 transition">
            {language === 'hi' ? 'संपर्क' : 'Contact'}
          </a>
        </div>

        {/* Disclaimer (Tiny at bottom as specified) */}
        <div className="bg-red-900/60 rounded-2xl p-3.5 border border-yellow-500/20 max-w-2xl text-[11px] text-amber-200/70 leading-relaxed flex items-start gap-2 text-left">
          <ShieldAlert className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
          <p>
            {language === 'hi'
              ? 'मेन्यू और कीमतें बिना सूचना के बदल सकती हैं। अगर यहाँ कोई जानकारी गलत लगे, तो कृपया सीधे दुकान मालिक से संपर्क करें।'
              : 'Menu items and prices are subject to change without prior notice. If you notice any incorrect information here, please contact the shop owner directly.'}
          </p>
        </div>

        {/* Exact Footer Credit Line Required */}
        <div className="pt-4 border-t border-yellow-500/20 w-full text-xs font-medium text-amber-200">
          <p>
            {language === 'hi'
              ? '❤️ के साथ लक्ष्य बेकर्स & स्वीट्स के लिए'
              : 'Made with ❤️ for Lakshya Baker & Sweets'}
          </p>
          <p className="text-[10px] text-amber-300/50 mt-1">
            © {new Date().getFullYear()} Lakshya Baker & Sweets. Katehri Bazar, Ambedkar Nagar, UP.
          </p>
        </div>
      </div>
    </footer>
  );
};
