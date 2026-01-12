"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'th' | 'en' | 'zh';

type Translations = {
  [key in Language]: {
    home: string;
    activities: string;
    ticketing: string;
    souvenirs: string;
    futureProjects: string;
    login: string;
    signup: string;
    myStudio: string;
    artistRequest: string;
    whichArtist: string;
    submit: string;
    points: string;
    tickets: string;
    collection: string;
    logout: string;
    newsFeed: string;
    filterAll: string;
    filterEvents: string;
    filterSeries: string;
    filterExclusive: string;
  };
};

const translations: Translations = {
  th: {
    home: 'หน้าหลัก',
    activities: 'กิจกรรม',
    ticketing: 'จองบัตร',
    souvenirs: 'ของที่ระลึก',
    futureProjects: 'โปรเจกต์ในอนาคต',
    login: 'เข้าสู่ระบบ',
    signup: 'สมัครสมาชิก',
    myStudio: 'My Studio',
    artistRequest: 'เสนอศิลปิน',
    whichArtist: 'คุณอยากเห็นศิลปินคนไหนร่วมงานกับเรา?',
    submit: 'ส่งข้อมูล',
    points: 'คะแนนสะสม',
    tickets: 'บัตรของฉัน',
    collection: 'ของสะสม',
    logout: 'ออกจากระบบ',
    newsFeed: 'ข่าวสารล่าสุด',
    filterAll: 'ทั้งหมด',
    filterEvents: 'อีเวนต์',
    filterSeries: 'ซีรีส์',
    filterExclusive: 'สมาชิกเท่านั้น',
  },
  en: {
    home: 'Home',
    activities: 'Activities',
    ticketing: 'Ticketing',
    souvenirs: 'Souvenirs',
    futureProjects: 'Future Projects',
    login: 'Login',
    signup: 'Sign Up',
    myStudio: 'My Studio',
    artistRequest: 'Artist Request',
    whichArtist: 'Which artist do you want to see next?',
    submit: 'Submit',
    points: 'Points',
    tickets: 'My Tickets',
    collection: 'Collection',
    logout: 'Logout',
    newsFeed: 'News Feed',
    filterAll: 'All',
    filterEvents: 'Events',
    filterSeries: 'Series',
    filterExclusive: 'Member Exclusive',
  },
  zh: {
    home: '主页',
    activities: '活动',
    ticketing: '票务',
    souvenirs: '纪念品',
    futureProjects: '未来项目',
    login: '登录',
    signup: '注册',
    myStudio: '我的工作室',
    artistRequest: '艺人请求',
    whichArtist: '你想看到哪位艺人？',
    submit: '提交',
    points: '积分',
    tickets: '我的票',
    collection: '收藏',
    logout: '登出',
    newsFeed: '新闻动态',
    filterAll: '全部',
    filterEvents: '活动',
    filterSeries: '系列',
    filterExclusive: '会员专属',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations['en']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: keyof Translations['en']) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
