import React from 'react';
import { Store, UserCheck, Heart, Sparkles, MapPin } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface AboutSectionProps {
  language: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  return (
    <section id="about" className="py-12 px-4 bg-gradient-to-b from-amber-50 to-orange-50/40">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-red-100 text-red-800 rounded-full text-xs md:text-sm font-semibold mb-2">
            <Store className="w-4 h-4" />
            <span>{language === 'hi' ? 'दुकान के बारे में' : 'About Our Shop'}</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 font-serif">
            {language === 'hi' ? 'स्वादिष्ट यादें, शुद्ध मिठास!' : 'Delicious Moments, Pure Sweetness!'}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-2 rounded-full" />
        </div>

        {/* Story Text Card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-amber-200/60 mb-8 text-slate-700 leading-relaxed text-sm md:text-base">
          <p className="mb-3 font-medium text-slate-800">
            {language === 'hi'
              ? 'लक्ष्य बेकर्स & स्वीट्स कटेहरी बाज़ार (अम्बेडकर नगर) की सबसे विश्वसनीय और प्रसिद्ध दुकान है, जहाँ आपको शुद्ध देसी घी की पारंपरिक मिठाइयाँ, ताज़ा बेकरी केक और चटपटा फास्ट फ़ूड एक ही स्थान पर मिलता है।'
              : 'Lakshya Baker & Sweets is Katehri Bazar’s (Ambedkar Nagar) most trusted and popular shop, offering pure desi ghee sweets, fresh bakery cakes, and delicious fast food all under one roof.'}
          </p>
          <p>
            {language === 'hi'
              ? 'दुकान मालिक अनिल अग्रहरि जी ग्राहकों की संतुष्टि, स्वच्छता और सर्वोत्तम गुणवत्ता को अपनी सर्वोच्च प्राथमिकता मानते हैं। चाहे त्यौहार हो या रोज़मर्रा की खुशियाँ, हम आपके हर पल को मीठा और खास बनाते हैं!'
              : 'Owner Anil Agrahari prioritizes customer satisfaction, hygiene, and top quality above all else. Whether it is a festival celebration or everyday cravings, we make every moment sweet and special!'}
          </p>
        </div>

        {/* Gallery Grid showing shop photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Photo 1: Sweets counter with owner */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-amber-100 group">
            <div className="relative h-56 overflow-hidden">
              <img
                src="/sweets_counter.jpg"
                alt="Lakshya Sweets Counter & Owner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <div className="text-white">
                  <span className="bg-amber-500 text-red-950 font-bold text-[11px] px-2 py-0.5 rounded-full inline-block mb-1">
                    {language === 'hi' ? 'मालिक & काउंटर' : 'Owner & Counter'}
                  </span>
                  <h3 className="font-bold text-sm md:text-base">
                    {language === 'hi' ? 'अनिल अग्रहरि जी' : 'Anil Agrahari'}
                  </h3>
                </div>
              </div>
            </div>
            <div className="p-4 text-xs text-slate-600">
              {language === 'hi'
                ? 'शुद्ध मिठाइयों का भव्य काउंटर - गुलाब जामुन, बतीसा और लड्डू का अद्भुत स्वाद।'
                : 'Grand sweets counter featuring fresh Gulab Jamuns, Batisa, and Laddus.'}
            </div>
          </div>

          {/* Photo 2: Shop Interior with Balloons */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-amber-100 group">
            <div className="relative h-56 overflow-hidden">
              <img
                src="/shop_interior.jpg"
                alt="Lakshya Shop Interior Decor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <div className="text-white">
                  <span className="bg-red-600 text-white font-bold text-[11px] px-2 py-0.5 rounded-full inline-block mb-1">
                    {language === 'hi' ? 'दुकान का परिसर' : 'Shop Interior'}
                  </span>
                  <h3 className="font-bold text-sm md:text-base">
                    {language === 'hi' ? 'बेकरी एवं फास्ट फूड कॉर्नर' : 'Bakery & Fast Food Corner'}
                  </h3>
                </div>
              </div>
            </div>
            <div className="p-4 text-xs text-slate-600">
              {language === 'hi'
                ? 'भव्य सजावट, कोल्ड डिस्प्ले काउंटर एवं बैठने का आरामदायक और साफ़-सुथरा माहौल।'
                : 'Clean, festive interior with modern bakery glass cases and comfortable vibe.'}
            </div>
          </div>

          {/* Photo 3: Packaged Sweets Shelf */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-amber-100 group">
            <div className="relative h-56 overflow-hidden">
              <img
                src="/packaged_sweets.jpg"
                alt="Packaged Sweets & Gift Boxes"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <div className="text-white">
                  <span className="bg-green-600 text-white font-bold text-[11px] px-2 py-0.5 rounded-full inline-block mb-1">
                    {language === 'hi' ? 'पैक्ड गिफ्ट बॉक्स' : 'Packaged Gift Packs'}
                  </span>
                  <h3 className="font-bold text-sm md:text-base">
                    {language === 'hi' ? 'ब्रांडेड मिठाइयाँ & ड्राईफ्रूट्स' : 'Branded Sweets & Dry Fruits'}
                  </h3>
                </div>
              </div>
            </div>
            <div className="p-4 text-xs text-slate-600">
              {language === 'hi'
                ? 'सोन पापड़ी, काजू, बादाम, नमकीन और डिब्बाबंद रसगुल्ला के ढेरों वेरायटी।'
                : 'Wide range of branded Soan Papdi, Cashews, Almonds, and packaged sweet boxes.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
