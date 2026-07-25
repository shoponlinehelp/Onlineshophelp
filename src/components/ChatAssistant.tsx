import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Phone, MessageCircle, Navigation, Sparkles, RefreshCw } from 'lucide-react';
import { Language, ChatMessage } from '../types';
import { SHOP_DETAILS, MENU_CATEGORIES } from '../data/menuData';

interface ChatAssistantProps {
  language: Language;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [questionCount, setQuestionCount] = useState(0);
  const [userName, setUserName] = useState('');
  const [hasStarted, setHasStarted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial welcome message
  const initialMessages: ChatMessage[] = [
    {
      id: 'welcome-1',
      sender: 'bot',
      textHi: `नमस्ते! 🙏 लक्ष्य बेकर्स & स्वीट्स में आपका स्वागत है।`,
      textEn: `Namaste! 🙏 Welcome to Lakshya Baker & Sweets.`,
    },
    {
      id: 'welcome-2',
      sender: 'bot',
      textHi: `क्या आप अभी दुकान पर ही मौजूद हैं?`,
      textEn: `Are you currently at the shop right now?`,
      options: [
        { labelHi: 'हाँ, दुकान पर हूँ 🏪', labelEn: 'Yes, at the shop 🏪', value: 'yes_at_shop' },
        { labelHi: 'नहीं, घर/बाहर हूँ 🏠', labelEn: 'No, outside/home 🏠', value: 'no_outside' },
      ],
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Handle restarting chat
  const handleResetChat = () => {
    setQuestionCount(0);
    setUserName('');
    setHasStarted(false);
    setMessages(initialMessages);
  };

  // Process user choice or typed message
  const handleOptionClick = (optionValue: string, labelHi: string, labelEn: string) => {
    if (questionCount >= 10) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      textHi: labelHi,
      textEn: labelEn,
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuestionCount((prev) => prev + 1);

    setTimeout(() => {
      processResponse(optionValue, labelHi);
    }, 400);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || questionCount >= 10) return;

    const userText = inputText.trim();
    setInputText('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      textHi: userText,
      textEn: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    const nextCount = questionCount + 1;
    setQuestionCount(nextCount);

    if (nextCount > 10) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-end-${Date.now()}`,
            sender: 'bot',
            textHi: 'नमस्ते 🙏, हमसे जुड़ने के लिए धन्यवाद!',
            textEn: 'Namaste 🙏, thank you for visiting!',
          },
        ]);
      }, 400);
      return;
    }

    setTimeout(() => {
      processTypedMessage(userText);
    }, 500);
  };

  // Process guided option choices
  const processResponse = (val: string, labelHi: string) => {
    const timestamp = Date.now();

    if (val === 'yes_at_shop') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `बहुत बढ़िया! 😋 आज हमारे पास ताज़ा बतीसा, गुलाब जामुन, पनीर बर्गर, पिज्जा और ठंडा ओरियो शेक तैयार है! आप किस चीज़ के बारे में जानना चाहते हैं?`,
        textEn: `Awesome! 😋 Today we have fresh Batisa, Gulab Jamun, Paneer Burger, Pizza & cold Oreo Shake ready! What would you like to explore?`,
        options: [
          { labelHi: '🍬 मिठाइयाँ एवं रेट', labelEn: '🍬 Sweets & Prices', value: 'opt_sweets' },
          { labelHi: '🍕 पिज्जा & बर्गर', labelEn: '🍕 Pizza & Burgers', value: 'opt_fastfood' },
          { labelHi: '🥡 चौमीन & चाइनीज', labelEn: '🥡 Chowmein & Chinese', value: 'opt_chinese' },
          { labelHi: '💳 ऑनलाइन पेमेंट (GPay/UPI)', labelEn: '💳 Pay via UPI / GPay', value: 'opt_upi' },
        ],
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'no_outside') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `कोई बात नहीं! आप जब भी कटेहरी बाज़ार आएं, हमसे ज़रूर मिलें।\n\n👤 **दुकान मालिक:** अनिल अग्रहरि\n📞 **फोन/व्हाट्सएप:** 9125235235\n📍 **स्थान:** कटेहरी बाज़ार, अम्बेडकर नगर`,
        textEn: `No problem! Whenever you visit Katehri Bazar, do drop by.\n\n👤 **Owner:** Anil Agrahari\n📞 **Phone/WhatsApp:** 9125235235\n📍 **Location:** Katehri Bazar, Ambedkar Nagar`,
        showContactButtons: true,
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_sweets') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `🍬 **ताज़ा मिठाइयाँ:**\n• फॉर्च्यून बतीसा - ₹300/kg\n• गुलाब जामुन - ₹300/kg\n• खजूर लड्डू - ₹800/kg\n\nडिब्बाबंद रसगुल्ला, सोन पापड़ी और काजू उपहार बॉक्स भी उपलब्ध हैं!`,
        textEn: `🍬 **Fresh Sweets:**\n• Fourtune Batisa - ₹300/kg\n• Gulab Jamun - ₹300/kg\n• Khajur Laddu - ₹800/kg\n\nPackaged Rasgulla, Soan Papdi & Cashew gift packs also available!`,
        options: [
          { labelHi: '🍕 फास्ट फ़ूड देखें', labelEn: '🍕 See Fast Food', value: 'opt_fastfood' },
          { labelHi: '👤 मालिक से बात करें', labelEn: '👤 Talk to Owner', value: 'opt_contact' },
        ],
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_fastfood') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `🍕 **लोकप्रिय फास्ट फूड:**\n• आलू टिक्की बर्गर - ₹30\n• पनीर बर्गर - ₹70\n• सिंगल टॉपिंग पिज्जा - ₹60 से शुरू\n• डबल टॉपिंग पिज्जा - ₹80\n• कोल्ड कॉफ़ी - ₹70`,
        textEn: `🍕 **Popular Fast Food:**\n• Aloo Tikki Burger - ₹30\n• Paneer Burger - ₹70\n• Single Topping Pizza - Starts ₹60\n• Double Topping Pizza - ₹80\n• Cold Coffee - ₹70`,
        options: [
          { labelHi: '🥡 चाइनीज नूडल्स', labelEn: '🥡 Chinese Noodles', value: 'opt_chinese' },
          { labelHi: '📍 दुकान का पता', labelEn: '📍 Get Directions', value: 'opt_map' },
        ],
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_chinese') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `🥡 **चाइनीज स्पेशल:**\n• वेज चौमीन - Half ₹30 / Full ₹60\n• पनीर चौमीन - Half ₹50 / Full ₹100\n• चिली पनीर - Half ₹80 / Full ₹140\n• वेज मोमोस - Half ₹25 / Full ₹40`,
        textEn: `🥡 **Chinese Specials:**\n• Veg Chowmein - Half ₹30 / Full ₹60\n• Paneer Chowmein - Half ₹50 / Full ₹100\n• Chilli Paneer - Half ₹80 / Full ₹140\n• Veg Momo - Half ₹25 / Full ₹40`,
        options: [
          { labelHi: '🍬 मिठाइयाँ देखें', labelEn: '🍬 See Sweets', value: 'opt_sweets' },
          { labelHi: '👤 मालिक से व्हाट्सएप करें', labelEn: '👤 WhatsApp Owner', value: 'opt_contact' },
        ],
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_upi') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `💳 **ऑनलाइन पेमेंट (GPay / PhonePe / Paytm / BHIM):**\n\n• **GPay/PhonePe नंबर:** 9125235235\n• **UPI ID:** UB9A0Q0Y0T9L308673\n• **खाता नाम:** Anil Agrahari (Lakshya Baker & Sweets)\n\nआप इस नंबर या UPI ID पर किसी भी ऐप से सीधे पैसे ट्रांसफर कर सकते हैं!`,
        textEn: `💳 **Online Payment (GPay / PhonePe / Paytm / BHIM):**\n\n• **GPay/PhonePe Number:** 9125235235\n• **UPI ID:** UB9A0Q0Y0T9L308673\n• **Account Name:** Anil Agrahari (Lakshya Baker & Sweets)\n\nYou can transfer directly using this phone number or UPI ID from any payment app!`,
        options: [
          { labelHi: 'मुख्य मेन्यू', labelEn: 'Main Menu', value: 'yes_at_shop' },
        ],
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_contact') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `आप दुकान मालिक **अनिल अग्रहरि** जी से सीधे संपर्क कर सकते हैं:`,
        textEn: `You can directly reach out to owner **Anil Agrahari**:`,
        showContactButtons: true,
      };
      setMessages((prev) => [...prev, botMsg]);
    } else if (val === 'opt_map') {
      const botMsg: ChatMessage = {
        id: `bot-${timestamp}`,
        sender: 'bot',
        textHi: `📍 **दुकान का पता:** कटेहरी बाज़ार, अम्बेडकर नगर, उत्तर प्रदेश। गूगल मैप्स पर रास्ता देखने के लिए नीचे बटन दबाएं:`,
        textEn: `📍 **Address:** Katehri Bazar, Ambedkar Nagar, UP. Tap below for Google Maps directions:`,
        options: [
          { labelHi: '📍 रास्ता खोलें (Google Maps)', labelEn: '📍 Open Directions', value: 'link_map', actionType: 'link', linkUrl: SHOP_DETAILS.mapsUrl },
        ],
        showContactButtons: true,
      };
      setMessages((prev) => [...prev, botMsg]);
    }
  };

  // Process typed message search logic
  const processTypedMessage = (userQuery: string) => {
    const timestamp = Date.now();
    const q = userQuery.toLowerCase().trim();

    // Check if user input is a name greeting
    if (!userName && (q.includes('mera naam') || q.includes('my name is') || q.length < 20)) {
      // Check for Indian name gender heuristics
      const isFemale = /\b(priya|pooja|anita|radha|sneha|pOOja|kavita|simran|divya|shweta|richa|neha|aarti|riyak|sonam|muskan|kajal|reena|swati|megha)\b/i.test(q);
      const isMale = /\b(rahul|amit|rohit|shivam|anil|vikas|saurabh|deepak|sachin|abhishek|varun|alok|aditya|sunil|manish|vijay|rajesh|pawan)\b/i.test(q);

      let extractedName = userQuery.replace(/mera naam|my name is|main|i am|hun|hu/gi, '').trim();
      if (!extractedName) extractedName = userQuery;

      setUserName(extractedName);

      let greetingHi = `नमस्ते ${extractedName}! 🙏`;
      let greetingEn = `Hello ${extractedName}! 🙏`;

      if (isFemale) {
        greetingHi = `Beautiful girl 🌸 ${extractedName}! लक्ष्य बेकर्स & स्वीट्स में आपका स्वागत है।`;
        greetingEn = `Beautiful girl 🌸 ${extractedName}! Welcome to Lakshya Baker & Sweets.`;
      } else if (isMale) {
        greetingHi = `Handsome boy 😎 ${extractedName}! लक्ष्य बेकर्स & स्वीट्स में आपका स्वागत है।`;
        greetingEn = `Handsome boy 😎 ${extractedName}! Welcome to Lakshya Baker & Sweets.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-greet-${timestamp}`,
          sender: 'bot',
          textHi: greetingHi,
          textEn: greetingEn,
          options: [
            { labelHi: '🍬 मिठाइयाँ देखें', labelEn: '🍬 Sweets Menu', value: 'opt_sweets' },
            { labelHi: '🍕 फास्ट फ़ूड देखें', labelEn: '🍕 Fast Food Menu', value: 'opt_fastfood' },
          ],
        },
      ]);
      return;
    }

    // Search item in Menu Data
    const allItems = MENU_CATEGORIES.flatMap((c) => c.items);
    const matchedItem = allItems.find(
      (item) =>
        item.nameHi.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        q.includes(item.nameHi.toLowerCase()) ||
        q.includes(item.nameEn.toLowerCase())
    );

    if (matchedItem) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-found-${timestamp}`,
          sender: 'bot',
          textHi: `✨ **${matchedItem.nameHi}** का मूल्य: **${matchedItem.price}** है।`,
          textEn: `✨ Price of **${matchedItem.nameEn}**: **${matchedItem.price}**.`,
          options: [
            { labelHi: 'अन्य आइटम खोजें', labelEn: 'Search other items', value: 'yes_at_shop' },
            { labelHi: '👤 मालिक से बात करें', labelEn: 'Talk to Owner', value: 'opt_contact' },
          ],
        },
      ]);
      return;
    }

    // Check if query is about sweets, pizza, burger, chowmein general keywords
    if (q.includes('sweet') || q.includes('मिल्ठ') || q.includes('मिठाई') || q.includes('mithai')) {
      processResponse('opt_sweets', userQuery);
      return;
    }
    if (q.includes('pizza') || q.includes('पिज्जा')) {
      processResponse('opt_fastfood', userQuery);
      return;
    }
    if (q.includes('chowmein') || q.includes('noodles') || q.includes('चौमीन')) {
      processResponse('opt_chinese', userQuery);
      return;
    }

    // Item not found rule (Rule 4)
    if (q.includes('item') || q.includes('price') || q.includes('rate') || q.includes('मिलेगा') || q.includes('है क्या')) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-notfound-${timestamp}`,
          sender: 'bot',
          textHi: `यह आइटम हमारी लिस्ट में नहीं है, लेकिन आप दुकान मालिक से सीधे पूछ सकते हैं 🙂`,
          textEn: `This item is not in our standard menu list, but you can ask the shop owner directly 🙂`,
          showContactButtons: true,
        },
      ]);
      return;
    }

    // Fallback rule (Rule 5)
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-fallback-${timestamp}`,
        sender: 'bot',
        textHi: `माफ़ कीजिये, मुझे समझ नहीं आया 🙏 कृपया नीचे दिए गए विकल्पों में से चुनें:`,
        textEn: `Sorry, I didn't quite catch that 🙏 Please select from one of the options below:`,
        options: [
          { labelHi: '🍬 मिठाइयों की सूची', labelEn: '🍬 Sweets Menu', value: 'opt_sweets' },
          { labelHi: '🍕 पिज्जा & बर्गर', labelEn: '🍕 Fast Food Menu', value: 'opt_fastfood' },
          { labelHi: '👤 मालिक से बात करें', labelEn: '👤 Talk to Owner', value: 'opt_contact' },
          { labelHi: '📍 रास्ता (Get Directions)', labelEn: '📍 Get Directions', value: 'opt_map' },
        ],
      },
    ]);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white p-3.5 rounded-full shadow-2xl border-2 border-yellow-300 flex items-center gap-2 group transition-all duration-300 transform hover:scale-105"
        title="Help & Menu Assistant"
      >
        <div className="relative">
          <MessageSquare className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        </div>
        <span className="hidden sm:inline font-bold text-xs md:text-sm text-amber-100 pr-1">
          {language === 'hi' ? 'सहायक / हेल्प' : 'Ask Assistant'}
        </span>
      </button>

      {/* Floating Chat Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] sm:h-[600px] border-2 border-yellow-400/80">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-800 via-red-700 to-amber-900 text-white p-4 flex items-center justify-between border-b border-yellow-400/30">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.jpg"
                  alt="Assistant"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-contain bg-red-950 p-0.5 border-2 border-yellow-400"
                />
                <div>
                  <h3 className="font-bold text-sm md:text-base font-serif text-amber-200">
                    {language === 'hi' ? 'लक्ष्य हेल्प असिस्टेंट 🤖' : 'Lakshya Assistant 🤖'}
                  </h3>
                  <span className="text-[11px] text-amber-100/80 block">
                    {language === 'hi' ? 'दुकान गाइड एवं रेट लिस्ट' : 'Shop Helper & Price Guide'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetChat}
                  className="p-1.5 text-amber-200 hover:text-white rounded-full hover:bg-white/10 transition"
                  title="Reset Chat"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-amber-200 hover:text-white rounded-full hover:bg-white/10 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-amber-50/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs md:text-sm whitespace-pre-line leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-red-800 text-white rounded-br-none'
                        : 'bg-white text-slate-800 border border-amber-200 rounded-bl-none'
                    }`}
                  >
                    {language === 'hi' ? msg.textHi : msg.textEn}
                  </div>

                  {/* Render Quick Option Buttons */}
                  {msg.options && msg.options.length > 0 && questionCount <= 10 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.options.map((opt, idx) => {
                        if (opt.actionType === 'link' && opt.linkUrl) {
                          return (
                            <a
                              key={idx}
                              href={opt.linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-red-950 font-bold text-xs rounded-xl transition shadow-xs flex items-center gap-1"
                            >
                              <span>{language === 'hi' ? opt.labelHi : opt.labelEn}</span>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={idx}
                            onClick={() => handleOptionClick(opt.value, opt.labelHi, opt.labelEn)}
                            className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-900 font-bold text-xs rounded-xl border border-red-200 transition shadow-xs text-left"
                          >
                            {language === 'hi' ? opt.labelHi : opt.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Render Call/WhatsApp Buttons for Contact Requests */}
                  {msg.showContactButtons && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a
                        href={SHOP_DETAILS.callUrl}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1 shadow-xs transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? '📞 कॉल करें' : '📞 Call Now'}</span>
                      </a>
                      <a
                        href={SHOP_DETAILS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-green-500 hover:bg-green-400 text-white font-bold text-xs rounded-xl flex items-center gap-1 shadow-xs transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? '💬 व्हाट्सएप करें' : '💬 WhatsApp'}</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-amber-200 flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={questionCount > 10}
                placeholder={
                  questionCount > 10
                    ? language === 'hi'
                      ? 'सेशन समाप्त हो गया है 🙏'
                      : 'Session ended 🙏'
                    : language === 'hi'
                    ? 'यहाँ लिखें (उदा. बर्गर का क्या रेट है?)...'
                    : 'Type here (e.g., price of burger?)...'
                }
                className="flex-1 px-3.5 py-2 bg-amber-50/50 border border-amber-300 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-red-600 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || questionCount > 10}
                className="p-2.5 bg-red-800 hover:bg-red-700 disabled:bg-slate-300 text-white rounded-xl transition shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
