import { Phone, Clock, Mail, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Language } from '../../types';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'FR', flag: '🇩🇿' },
  { code: 'ar', label: 'عر', flag: '🇩🇿' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

export default function TopBar() {
  const { t, language, setLanguage } = useApp();

  return (
    <div className="bg-iris-dark text-white text-xs sm:text-sm">
      <div className="page-container">
        <div className="flex items-center justify-between py-2 gap-2">
          {/* Left: Contact info */}
          <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
            <a
              href={`tel:${t.topbar.callUs}`}
              className="flex items-center gap-1.5 hover:text-iris-red-300 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-iris-red-400" />
              <span className="font-semibold">{t.topbar.callUs}</span>
            </a>
            <span className="hidden sm:flex items-center gap-1.5 text-gray-300 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-iris-red-400" />
              {t.topbar.hours}
            </span>
            <a
              href={`mailto:${t.topbar.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-iris-red-300 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-iris-red-400" />
              {t.topbar.email}
            </a>
          </div>

          {/* Right: Language switcher */}
          <div className="flex items-center gap-1 shrink-0">
            <Globe className="w-3.5 h-3.5 text-gray-400" />
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-all duration-200 ${
                  language === lang.code
                    ? 'bg-iris-red-500 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
