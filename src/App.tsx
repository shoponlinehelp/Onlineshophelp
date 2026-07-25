import React, { useState } from 'react';
import { Language } from './types';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { ContactSection } from './components/ContactSection';
import { UpiModal } from './components/UpiModal';
import { ChatAssistant } from './components/ChatAssistant';
import { Footer } from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>('hi');
  const [isUpiModalOpen, setIsUpiModalOpen] = useState<boolean>(false);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'hi' ? 'en' : 'hi'));
  };

  return (
    <div className="min-h-screen bg-amber-50/40 text-slate-800 font-sans selection:bg-red-600 selection:text-white flex flex-col">
      {/* 2-3 Second Animated Intro Loading Screen */}
      {isLoading && (
        <LoadingScreen
          language={language}
          onFinish={() => setIsLoading(false)}
        />
      )}

      {/* Main Presentation Website */}
      {!isLoading && (
        <>
          {/* Header Bar */}
          <Header
            language={language}
            onToggleLanguage={toggleLanguage}
            onOpenUpiModal={() => setIsUpiModalOpen(true)}
          />

          <main className="flex-1">
            {/* Hero Section */}
            <Hero
              language={language}
              onOpenUpiModal={() => setIsUpiModalOpen(true)}
            />

            {/* About Shop Section */}
            <AboutSection language={language} />

            {/* Complete Menu Section */}
            <MenuSection language={language} />

            {/* Contact & Map Section */}
            <ContactSection language={language} />
          </main>

          {/* Footer */}
          <Footer language={language} />

          {/* Floating Guided Chat / Quiz Assistant */}
          <ChatAssistant language={language} />

          {/* Scan & Pay UPI QR Modal */}
          <UpiModal
            isOpen={isUpiModalOpen}
            onClose={() => setIsUpiModalOpen(false)}
            language={language}
          />
        </>
      )}
    </div>
  );
}
