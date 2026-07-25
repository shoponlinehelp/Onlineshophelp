import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, User, Navigation, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface ContactSectionProps {
  language: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language }) => {
  return (
    <section id="contact" className="py-12 px-4 bg-gradient-to-b from-orange-50/30 to-amber-100/50">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-red-100 text-red-800 rounded-full text-xs md:text-sm font-semibold mb-2">
            <MapPin className="w-4 h-4 text-red-700" />
            <span>{language === 'hi' ? 'दुकान पर आएं या संपर्क करें' : 'Visit Us or Contact'}</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 font-serif">
            {language === 'hi' ? 'दुकान का पता एवं संपर्क' : 'Shop Address & Contact'}
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            {language === 'hi'
              ? 'अम्बेडकर नगर कटेहरी बाज़ार का सबसे प्रसिद्ध प्रतिष्ठान'
              : 'Katehri Bazar, Ambedkar Nagar’s Premier Bakery & Sweets Spot'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shop Information Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-amber-200 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Owner */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-amber-100 text-amber-900 rounded-2xl shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">
                    {language === 'hi' ? 'दुकान मालिक (Owner):' : 'Shop Owner:'}
                  </span>
                  <span className="font-bold text-slate-800 text-base">
                    {language === 'hi' ? SHOP_DETAILS.ownerHi : SHOP_DETAILS.owner}
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">
                    {language === 'hi' ? 'फोन नंबर (Call/WhatsApp):' : 'Phone Number:'}
                  </span>
                  <span className="font-extrabold text-slate-900 text-base font-mono">
                    {SHOP_DETAILS.phoneFormatted}
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-red-100 text-red-800 rounded-2xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">
                    {language === 'hi' ? 'दुकान का पूरा पता:' : 'Shop Address:'}
                  </span>
                  <span className="font-semibold text-slate-800 text-sm leading-snug block">
                    {language === 'hi' ? SHOP_DETAILS.addressHi : SHOP_DETAILS.addressEn}
                  </span>
                </div>
              </div>

              {/* Timing */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-orange-100 text-orange-800 rounded-2xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">
                    {language === 'hi' ? 'खुलने का समय:' : 'Opening Hours:'}
                  </span>
                  <span className="font-semibold text-slate-800 text-sm">
                    {language === 'hi' ? SHOP_DETAILS.timingHi : SHOP_DETAILS.timingEn}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick CTAs inside Card */}
            <div className="mt-6 pt-4 border-t border-amber-100 flex flex-col gap-2.5">
              <a
                href={SHOP_DETAILS.callUrl}
                className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow transition"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>{language === 'hi' ? '📞 सीधा कॉल करें (+91 91252 35235)' : '📞 Call Now (+91 91252 35235)'}</span>
              </a>

              <a
                href={SHOP_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-green-500 hover:bg-green-400 text-white font-bold text-sm rounded-xl shadow transition"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{language === 'hi' ? '💬 व्हाट्सएप पर मैसेज भेजें' : '💬 WhatsApp Message'}</span>
              </a>
            </div>
          </div>

          {/* Navigation & Directions Card */}
          <div className="bg-gradient-to-br from-red-800 to-amber-900 text-white rounded-3xl p-6 shadow-md flex flex-col justify-between border border-yellow-500/30">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 text-red-950 rounded-full text-xs font-bold mb-3">
                <Navigation className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'गूगल मैप्स नेविगेशन' : 'Google Maps Location'}</span>
              </div>

              <h3 className="text-xl font-bold font-serif text-amber-200 mb-2">
                {language === 'hi' ? 'कटेहरी बाज़ार में आसानी से पहुँचें' : 'Easy Directions to Shop'}
              </h3>

              <p className="text-xs text-amber-100/90 leading-relaxed mb-6">
                {language === 'hi'
                  ? 'नीचे दिए बटन पर क्लिक करके अपने फोन पर गूगल मैप्स खोलें और सीधे दुकान तक का रास्ता पाएं।'
                  : 'Tap the button below to open Google Maps on your phone for direct GPS turn-by-turn navigation.'}
              </p>

              {/* Decorative Map Graphic Box */}
              <div className="bg-red-950/60 rounded-2xl p-4 border border-yellow-500/30 mb-6 text-center">
                <MapPin className="w-10 h-10 text-yellow-400 mx-auto mb-2 animate-bounce" />
                <span className="font-bold text-sm text-amber-200 block">
                  Lakshya Baker & Sweets
                </span>
                <span className="text-[11px] text-amber-100/80">
                  Katehri Bazar, Ambedkar Nagar
                </span>
              </div>
            </div>

            {/* Direct Map Button required by specs */}
            <a
              href={SHOP_DETAILS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-yellow-400 hover:bg-yellow-300 text-red-950 font-extrabold text-sm rounded-2xl shadow-lg transition"
            >
              <Navigation className="w-4 h-4" />
              <span>{language === 'hi' ? '📍 रास्ता देखें (Get Directions)' : '📍 Get Directions'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
