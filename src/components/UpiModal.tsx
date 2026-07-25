import React, { useState } from 'react';
import { CreditCard, X, Copy, Check, ExternalLink, Smartphone, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { SHOP_DETAILS } from '../data/menuData';

interface UpiModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const UpiModal: React.FC<UpiModalProps> = ({ isOpen, onClose, language }) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(SHOP_DETAILS.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(SHOP_DETAILS.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  // Direct UPI Deep link schema for mobile UPI apps
  const upiDeepLink = `upi://pay?pa=${SHOP_DETAILS.upiId}&pn=${encodeURIComponent('Lakshya Baker & Sweets')}&cu=INR`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-yellow-400 max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-red-800 to-amber-900 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-yellow-300" />
            <div>
              <h3 className="font-bold text-base font-serif text-amber-200 leading-tight">
                {language === 'hi' ? 'ऑनलाइन पेमेंट डिटेल्स' : 'Online Payment Details'}
              </h3>
              <p className="text-[10px] text-amber-100/80">
                {language === 'hi' ? 'कटेहरी बाज़ार, अम्बेडकर नगर' : 'Katehri Bazar, Ambedkar Nagar'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-amber-200 hover:text-white hover:bg-white/10 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          <div className="flex items-center justify-center gap-1.5 text-xs text-amber-900 font-bold bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {language === 'hi'
                ? 'लक्ष्य बेकर्स & स्वीट्स - Verified Payment Account'
                : 'Lakshya Baker & Sweets - Verified Account'}
            </span>
          </div>

          {/* Option 1: Mobile Number Payment (GPay, PhonePe, Paytm) */}
          <div className="bg-gradient-to-br from-slate-50 to-amber-50/40 p-4 rounded-2xl border-2 border-amber-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold text-red-900 uppercase tracking-wider flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                {language === 'hi' ? '1. गूगल पे / फोन पे / पेटीएम नंबर' : '1. GPay / PhonePe / Paytm Mobile No'}
              </span>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                {language === 'hi' ? 'सबसे आसान' : 'Easiest'}
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mb-2">
              {language === 'hi'
                ? 'अपने UPI ऐप (Google Pay, PhonePe, Paytm, BHIM) में नीचे दिया नंबर डालकर पेमेंट करें:'
                : 'Enter this phone number directly in your Google Pay, PhonePe or Paytm app to transfer:'}
            </p>

            <div className="bg-white border-2 border-amber-300 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-xs">
              <div>
                <span className="text-[10px] text-slate-500 font-semibold block">
                  {language === 'hi' ? 'दुकान का ऑफिशियल नंबर:' : 'Official Phone Number:'}
                </span>
                <span className="font-mono text-base font-extrabold text-slate-900 tracking-wider block">
                  {SHOP_DETAILS.phone}
                </span>
              </div>
              <button
                onClick={handleCopyPhone}
                className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition shrink-0 shadow-sm"
              >
                {copiedPhone ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>{language === 'hi' ? 'नंबर कॉपी हुआ!' : 'Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{language === 'hi' ? 'नंबर कॉपी करें' : 'Copy Number'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Option 2: UPI ID Transfer */}
          <div className="bg-gradient-to-br from-slate-50 to-amber-50/40 p-4 rounded-2xl border-2 border-amber-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold text-red-900 uppercase tracking-wider flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-amber-600" />
                {language === 'hi' ? '2. डायरेक्ट यूपीआई आईडी (UPI ID)' : '2. Direct UPI ID'}
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mb-2">
              {language === 'hi'
                ? 'किसी भी बैंक ऐप या BHIM में यह UPI ID डालकर ट्रांसफर करें:'
                : 'Copy this UPI ID and paste it in your banking/UPI application:'}
            </p>

            <div className="bg-white border-2 border-amber-300 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-xs mb-2.5">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] text-slate-500 font-semibold block">
                  {language === 'hi' ? 'यूपीआई आईडी (UPI ID):' : 'UPI ID:'}
                </span>
                <span className="font-mono text-xs font-bold text-slate-900 truncate block">
                  {SHOP_DETAILS.upiId}
                </span>
              </div>
              <button
                onClick={handleCopyUpi}
                className="px-3 py-2 bg-yellow-500 hover:bg-yellow-400 text-red-950 font-bold text-xs rounded-lg flex items-center gap-1.5 transition shrink-0 shadow-sm"
              >
                {copiedUpi ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-red-950" />
                    <span>{language === 'hi' ? 'ID कॉपी हुई!' : 'Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{language === 'hi' ? 'ID कॉपी करें' : 'Copy ID'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct 1-Tap UPI Launch Button */}
            <a
              href={upiDeepLink}
              className="w-full py-2.5 bg-red-800 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-yellow-300" />
              <span>
                {language === 'hi'
                  ? '📱 सीधे UPI ऐप खोलें और पेमेंट करें'
                  : '📱 Open UPI App & Pay Now'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Account Owner & Address Confirmation */}
          <div className="p-3 bg-amber-100/70 border border-amber-300 rounded-2xl text-xs text-amber-950 space-y-1">
            <p className="font-bold">
              👤 {language === 'hi' ? 'खाता धारक (Owner):' : 'Account Name:'}{' '}
              <span className="text-red-900">अनिल अग्रहरि (Lakshya Baker & Sweets)</span>
            </p>
            <p className="text-[11px] text-amber-900">
              📍 {language === 'hi' ? 'स्थान:' : 'Location:'}{' '}
              {SHOP_DETAILS.addressHi}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

