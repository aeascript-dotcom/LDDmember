import React from 'react';
import Link from 'next/link';
import { Ticket, ShoppingBag, Radio, Mic2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const NavCards = () => {
    const { t } = useLanguage();

    const cards = [
        {
            title: t('activities'),
            icon: <Mic2 size={32} className="text-yellow-400" />,
            href: '/activities',
            bg: 'bg-gradient-to-br from-gray-900 to-gray-800'
        },
        {
            title: t('ticketing'),
            icon: <Ticket size={32} className="text-pink-500" />,
            href: '/ticketing',
            bg: 'bg-gradient-to-br from-gray-900 to-gray-800'
        },
        {
            title: t('souvenirs'),
            icon: <ShoppingBag size={32} className="text-blue-400" />,
            href: '/souvenirs',
            bg: 'bg-gradient-to-br from-gray-900 to-gray-800'
        },
        {
            title: t('futureProjects'),
            icon: <Radio size={32} className="text-purple-500" />,
            href: '/future-projects',
            bg: 'bg-gradient-to-br from-gray-900 to-gray-800'
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
            {cards.map((card, index) => (
                <Link
                    key={index}
                    href={card.href}
                    className={`
                        relative group overflow-hidden rounded-2xl p-6 ${card.bg}
                        border border-gray-800 hover:border-gray-600 transition-all duration-300
                        flex flex-col items-center justify-center gap-3 text-center
                        shadow-lg hover:shadow-pink-500/10 hover:-translate-y-1
                    `}
                >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                        {card.icon}
                    </div>
                    <span className="font-semibold text-gray-200 group-hover:text-white tracking-wide">
                        {card.title}
                    </span>
                </Link>
            ))}
        </div>
    );
};

export default NavCards;
