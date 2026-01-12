import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface FilterBarProps {
    currentFilter: string;
    onFilterChange: (filter: string) => void;
}

const FilterBar = ({ currentFilter, onFilterChange }: FilterBarProps) => {
    const { t } = useLanguage();

    const filters = [
        { key: 'All', label: t('filterAll') },
        { key: 'Events', label: t('filterEvents') },
        { key: 'Series', label: t('filterSeries') },
        { key: 'Member Exclusive', label: t('filterExclusive') },
    ];

    return (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6">
            {filters.map((filter) => (
                <button
                    key={filter.key}
                    onClick={() => onFilterChange(filter.key)}
                    className={`
                        whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all
                        ${currentFilter === filter.key
                            ? 'bg-white text-black'
                            : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'}
                    `}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
