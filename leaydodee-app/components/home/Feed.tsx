import React, { useState, useEffect } from 'react';
import { Article } from '../../types';
import { api } from '../../services/api';
import ArticleCard from './ArticleCard';
import FilterBar from './FilterBar';
import ArticleModal from './ArticleModal';

const Feed = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [filter, setFilter] = useState('All');
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            const data = await api.getArticles();
            setArticles(data);
            setLoading(false);
        };
        fetchArticles();
    }, []);

    const filteredArticles = filter === 'All'
        ? articles
        : articles.filter(a => a.category === filter);

    if (loading) {
        return <div className="text-center py-10 text-gray-500 animate-pulse">Loading updates...</div>;
    }

    return (
        <div>
            <FilterBar currentFilter={filter} onFilterChange={setFilter} />

            <div className="space-y-4">
                {filteredArticles.map(article => (
                    <ArticleCard
                        key={article.id}
                        article={article}
                        onClick={() => setSelectedArticle(article)}
                    />
                ))}
            </div>

            {selectedArticle && (
                <ArticleModal
                    article={selectedArticle}
                    onClose={() => setSelectedArticle(null)}
                />
            )}
        </div>
    );
};

export default Feed;
