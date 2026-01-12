"use client";

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Feed from '@/components/home/Feed';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <MainLayout>
        <div className="space-y-6">
            <header className="py-4">
                <h2 className="text-2xl font-bold text-white mb-1">{t('newsFeed')}</h2>
                <p className="text-gray-400 text-sm">Latest updates from LeayDoDee Studio</p>
            </header>

            <Feed />
        </div>
    </MainLayout>
  );
}
