import React from 'react';
import { Bell, LogIn } from 'lucide-react';
import { useMember } from '../../context/MemberContext';
import { useLanguage } from '../../context/LanguageContext';
import Link from 'next/link';

interface TopBarProps {
  onAuthClick: () => void;
}

const TopBar = ({ onAuthClick }: TopBarProps) => {
  const { user, logout } = useMember();
  const { t, setLanguage, language } = useLanguage();

  return (
    <div className="w-full bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800 text-white p-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          LeayDoDee
        </Link>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Language Switcher */}
        <div className="flex gap-2 text-sm font-medium">
          <button
            onClick={() => setLanguage('th')}
            className={`${language === 'th' ? 'text-pink-500' : 'text-gray-400'} hover:text-white transition`}
          >
            TH
          </button>
          <span className="text-gray-600">|</span>
          <button
            onClick={() => setLanguage('en')}
            className={`${language === 'en' ? 'text-pink-500' : 'text-gray-400'} hover:text-white transition`}
          >
            EN
          </button>
          <span className="text-gray-600">|</span>
          <button
            onClick={() => setLanguage('zh')}
            className={`${language === 'zh' ? 'text-pink-500' : 'text-gray-400'} hover:text-white transition`}
          >
            ZH
          </button>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-gray-800 transition">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Auth / Profile */}
        {user ? (
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="hidden sm:block text-sm font-medium hover:text-pink-400 transition">
              {user.name}
            </Link>
            <Link href="/dashboard" className="w-8 h-8 rounded-full overflow-hidden border border-gray-600">
               <img src={user.avatarUrl || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="User" />
            </Link>
            <button
                onClick={logout}
                className="text-xs text-gray-400 hover:text-white ml-2"
            >
                {t('logout')}
            </button>
          </div>
        ) : (
          <button
            onClick={onAuthClick}
            className="flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-gray-200 transition"
          >
            <LogIn size={16} />
            <span className="hidden sm:inline">{t('login')}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default TopBar;
