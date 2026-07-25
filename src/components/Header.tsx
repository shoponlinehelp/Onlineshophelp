import React from 'react';
import { Phone, MessageCircle, CreditCard, Globe } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  onOpenUpiModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onToggleLanguage, onOpenUpiModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-red-800/95 backdrop-blur-md text-white shadow-md border-b border-yellow-500/30">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Logo & Shop Name */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <img
            src="/logo.jpg"
            alt={SHOP_DETAILS.nameEn}
            referrerPolicy="no-referrer"
            className="w-11 h-11 md:w-12 md:h-12 rounded-xl object-contain bg-red-950 p-0.5 border-2 border-yellow-400 group-hover:scale-105 transition-transform shadow-md"
          />
          <div className="flex flex-col">
            <span className="font-bold text-base md:text-lg leading-tight text-amber-200 font-serif">
              {language === 'hi' ? SHOP_DETAILS.nameHi : SHOP_DETAILS.nameEn}
            </span>
            <span className="text-[10px] md:text-xs text-amber-100/80">
              {language === 'hi' ? 'कटेहरी बाज़ार' : 'Katehri Bazar'}
            </span>
          </div>
        </a>

        {/* Action Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* UPI Payment Button */}
          <button
            onClick={onOpenUpiModal}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-red-950 font-bold text-xs md:text-sm rounded-full transition shadow-sm"
            title="Online Payment Options"
          >
            <CreditCard className="w-4 h-4 text-red-900" />
            <span>{language === 'hi' ? 'ऑनलाइन पेमेंट' : 'Online Pay'}</span>
          </button>

          {/* Quick Call */}
          <a
            href={SHOP_DETAILS.callUrl}
            className="flex items-center justify-center p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full transition shadow-sm"
            title="Call Shop"
          >
            <Phone className="w-4 h-4" />
          </a>

          {/* Quick WhatsApp */}
          <a
            href={SHOP_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center p-2 bg-green-500 hover:bg-green-400 text-white rounded-full transition shadow-sm"
            title="WhatsApp Shop"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          {/* Language Switcher Toggle */}
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-900/80 hover:bg-red-900 text-amber-200 font-medium text-xs md:text-sm rounded-full border border-yellow-500/40 transition"
          >
            <Globe className="w-3.5 h-3.5 text-yellow-400" />
            <span>{language === 'hi' ? 'English' : 'हिंदी'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
