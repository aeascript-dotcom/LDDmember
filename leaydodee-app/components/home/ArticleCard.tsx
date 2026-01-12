import React from 'react';
import { Article } from '../../types';
import { PlayCircle, Lock } from 'lucide-react';
import { useMember } from '../../context/MemberContext';

interface ArticleCardProps {
    article: Article;
    onClick: () => void;
}

const ArticleCard = ({ article, onClick }: ArticleCardProps) => {
    const { user } = useMember();

    // Check if locked content
    const isLocked = article.isExclusive && !user;

    return (
        <div
            onClick={!isLocked ? onClick : undefined}
            className={`
                relative group bg-[#111] rounded-2xl overflow-hidden border border-gray-800
                hover:border-gray-600 transition-all duration-300 mb-4 cursor-pointer
                ${isLocked ? 'opacity-70 cursor-not-allowed' : ''}
            `}
        >
            <div className="flex flex-col md:flex-row">
                {/* Image Container */}
                <div className="w-full md:w-1/3 aspect-video md:aspect-auto relative overflow-hidden">
                    <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {article.videoUrl && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle size={48} className="text-white drop-shadow-lg" />
                        </div>
                    )}
                    {isLocked && (
                         <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                            <Lock size={32} className="text-gray-400" />
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col justify-center flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-pink-500 uppercase tracking-wider border border-pink-500/30 px-2 py-0.5 rounded">
                            {article.category}
                        </span>
                        <span className="text-xs text-gray-500">
                            {new Date(article.timestamp).toLocaleDateString()}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-pink-400 transition-colors">
                        {article.title}
                    </h3>

                    <p className="text-gray-400 text-sm line-clamp-2">
                        {article.summary}
                    </p>

                    {isLocked && (
                        <div className="mt-4 text-xs text-gray-500 italic">
                            * Login required to view this content
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArticleCard;
