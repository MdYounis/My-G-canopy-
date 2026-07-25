import React, { useEffect, useRef } from 'react';
import { Globe } from 'lucide-react';

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

export function LanguageSwitcher() {
  const isInitialized = useRef(false);

  useEffect(() => {
    const initTranslate = () => {
      if (isInitialized.current) return;
      isInitialized.current = true;
      
      // Clear any existing instances to prevent duplicates
      const container = document.getElementById('google_translate_element');
      if (container) container.innerHTML = '';
      
      new window.google.translate.TranslateElement(
        { 
          pageLanguage: 'en',
          includedLanguages: 'en,hi,ur',
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false
        },
        'google_translate_element'
      );
    };

    if (window.google && window.google.translate) {
      initTranslate();
    } else {
      window.googleTranslateElementInit = initTranslate;
      
      if (!document.getElementById('google-translate-script')) {
        const script = document.createElement('script');
        script.id = 'google-translate-script';
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, []);

  return (
    <div className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-xl px-3 py-1.5 overflow-hidden w-full">
      <Globe className="w-4 h-4 text-gray-400 shrink-0" />
      <div id="google_translate_element" className="translate-widget w-full" />
      <style>{`
        .translate-widget select {
          background-color: transparent;
          color: #fff;
          border: none;
          outline: none;
          font-size: 12px;
          cursor: pointer;
          width: 100%;
        }
        .translate-widget select option {
          background-color: #111;
          color: #fff;
        }
        .goog-te-gadget {
          color: transparent !important;
          font-size: 0px !important;
          display: flex;
          align-items: center;
          width: 100%;
        }
        .goog-te-gadget .goog-te-combo {
          margin: 0;
          color: #e5e7eb;
          background: transparent;
          font-size: 14px;
          padding: 4px;
          border-radius: 6px;
          width: 100%;
        }
        .goog-logo-link {
          display:none !important;
        }
        .goog-te-gadget span {
          display: none !important;
        }
        body {
          top: 0px !important; 
        }
        .skiptranslate iframe {
          display: none !important;
        }
      `}</style>
    </div>
  );
}
