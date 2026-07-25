import React from 'react';
import { Phone, MessageCircle, MapPin, Sparkles, Utensils, CreditCard } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface HeroProps {
  language: Language;
  onOpenUpiModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onOpenUpiModal }) => {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-red-800 via-red-700 to-amber-900 text-white pt-8 pb-12 px-4 overflow-hidden">
      {/* Decorative Traditional Backdrop Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fef08a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Main Logo Showcase */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-3 bg-yellow-400/30 rounded-3xl blur-xl group-hover:bg-yellow-400/50 transition-all duration-300" />
          <img
            src="/logo.jpg"
            alt={SHOP_DETAILS.nameEn}
            referrerPolicy="no-referrer"
            className="relative w-44 h-44 md:w-56 md:h-56 rounded-3xl object-contain bg-red-950 p-1 border-4 border-yellow-400 shadow-2xl transition-transform duration-300 group-hover:scale-102"
          />
        </div>

        {/* Shop Name Header */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-amber-200 font-serif tracking-tight drop-shadow">
          {language === 'hi' ? SHOP_DETAILS.nameHi : SHOP_DETAILS.nameEn}
        </h1>

        {/* Subtitle / Tagline */}
        <p className="text-base md:text-xl text-amber-100 max-w-2xl mt-3 font-medium leading-relaxed">
          {language === 'hi' ? SHOP_DETAILS.taglineHi : SHOP_DETAILS.taglineEn}
        </p>

        {/* Address Badge */}
        <div className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-red-950/60 text-amber-200 rounded-full text-xs md:text-sm border border-yellow-500/30">
          <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
          <span>{language === 'hi' ? SHOP_DETAILS.addressHi : SHOP_DETAILS.addressEn}</span>
        </div>

        {/* Primary Action Buttons (2 Prominent Buttons + Directions) */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 w-full max-w-md">
          {/* Call Now Button */}
          <a
            href={SHOP_DETAILS.callUrl}
            className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-2xl shadow-lg hover:shadow-emerald-900/40 transform hover:-translate-y-0.5 transition"
          >
            <Phone className="w-5 h-5 fill-current" />
            <span>{language === 'hi' ? '📞 कॉल करें' : '📞 Call Now'}</span>
          </a>

          {/* WhatsApp Now Button */}
          <a
            href={SHOP_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold rounded-2xl shadow-lg hover:shadow-green-900/40 transform hover:-translate-y-0.5 transition"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>{language === 'hi' ? '💬 व्हाट्सएप करें' : '💬 WhatsApp Now'}</span>
          </a>
        </div>

        {/* Secondary Directions & UPI Buttons */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-xs md:text-sm">
          <a
            href={SHOP_DETAILS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 rounded-xl border border-amber-400/40 transition"
          >
            <MapPin className="w-4 h-4 text-yellow-400" />
            <span>{language === 'hi' ? '📍 दुकान का रास्ता (Map)' : '📍 Get Directions'}</span>
          </a>

          <button
            onClick={onOpenUpiModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-400 text-red-950 font-bold rounded-xl hover:bg-yellow-300 transition shadow"
          >
            <CreditCard className="w-4 h-4" />
            <span>{language === 'hi' ? '💳 UPI / नंबर से पेमेंट करें' : '💳 Pay via UPI / Phone No'}</span>
          </button>
        </div>

        {/* Quick Menu Anchors */}
        <div className="mt-8 pt-6 border-t border-yellow-500/20 flex flex-wrap justify-center gap-2 text-xs md:text-sm">
          <a href="#sweets" className="px-3 py-1.5 bg-red-900/70 hover:bg-red-900 text-amber-200 rounded-lg border border-yellow-500/30 transition">
            🍬 {language === 'hi' ? 'मिठाइयाँ' : 'Sweets'}
          </a>
          <a href="#fastfood" className="px-3 py-1.5 bg-red-900/70 hover:bg-red-900 text-amber-200 rounded-lg border border-yellow-500/30 transition">
            🍕 {language === 'hi' ? 'पिज्जा & फास्ट फूड' : 'Pizza & Fast Food'}
          </a>
          <a href="#chinese" className="px-3 py-1.5 bg-red-900/70 hover:bg-red-900 text-amber-200 rounded-lg border border-yellow-500/30 transition">
            🥡 {language === 'hi' ? 'चौमीन & चाइनीज' : 'Chowmein & Chinese'}
          </a>
          <a href="#contact" className="px-3 py-1.5 bg-red-900/70 hover:bg-red-900 text-amber-200 rounded-lg border border-yellow-500/30 transition">
            📞 {language === 'hi' ? 'संपर्क करें' : 'Contact Us'}
          </a>
        </div>
      </div>
    </section>
  );
};
