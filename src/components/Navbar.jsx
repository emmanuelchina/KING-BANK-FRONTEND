import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom"; 
import { Globe } from "lucide-react";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const languages = [
    { code: "en", flag: "🇺🇸", name: "EN" },
    { code: "de", flag: "🇩🇪", name: "DE" },
    { code: "fr", flag: "🇫🇷", name: "FR" },
    { code: "es", flag: "🇪🇸", name: "ES" },
    { code: "zh", flag: "🇨🇳", name: "ZH" },
  ];

  const handleChangeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
    localStorage.setItem("lang", e.target.value);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95vw] max-w-5xl ">
      {/* Single Row - Everything Visible */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/60 rounded-2xl shadow-xl px-6 py-4 flex items-center justify-between min-h-[68px]">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 hover:scale-105 transition-all">
          <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg border border-white/40">
            <span className="text-white font-bold text-lg">KB</span>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight hidden sm:inline">Kings Bank</span>
        </Link>

        {/* All Links + Language - Always Visible */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          
          {/* Login Button */}
          <Link
            to="/login"
            className={`px-5 sm:px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-200 whitespace-nowrap ${
              isActive('/login')
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 bg-white/50'
            }`}
          >
            {t("nav.login")}
          </Link>
          
          {/* Register Button (Primary) */}
          <Link
            to="/register"
            className="px-6 sm:px-8 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 text-sm whitespace-nowrap"
          >
            {t("nav.register")}
          </Link>

          {/* Language Selector - Compact */}
          <div className="relative">
            <select
              value={i18n.language}
              onChange={handleChangeLanguage}
              className="w-14 h-11 bg-white/70 border border-gray-200 rounded-full text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 appearance-none cursor-pointer hover:shadow-md hover:bg-white transition-all flex items-center justify-center"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>{lang.flag}</option>
              ))}
            </select>
            <Globe className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />
          </div>
        </div>
      </div>
    </nav>
  );
}
