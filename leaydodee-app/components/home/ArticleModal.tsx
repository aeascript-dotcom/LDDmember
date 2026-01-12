import React from 'react';
import { Article } from '../../types';
import { X } from 'lucide-react';

interface ArticleModalProps {
    article: Article;
    onClose: () => void;
}

const ArticleModal = ({ article, onClose }: ArticleModalProps) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4">
            <div className="bg-[#111] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-800 relative shadow-2xl animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-black/50 p-2 rounded-full text-white hover:bg-white hover:text-black transition"
                >
                    <X size={24} />
                </button>

                {/* Media Header */}
                <div className="w-full aspect-video bg-black relative">
                    {article.videoUrl ? (
                         // Using img as placeholder for video/gif as requested, or actual video tag if it was a real video file
                         // Since dummy data has GIF URL, img tag works well.
                        <img
                            src={article.videoUrl}
                            alt={article.title}
                            className="w-full h-full object-contain"
                        />
                    ) : (
                        <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-sm font-bold text-pink-500 uppercase tracking-wider">
                            {article.category}
                        </span>
                        <span className="text-gray-600">|</span>
                        <span className="text-sm text-gray-500">
                            {new Date(article.timestamp).toLocaleDateString()}
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                        {article.title}
                    </h2>

                    <div
                        className="prose prose-invert prose-lg max-w-none text-gray-300"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ArticleModal;
