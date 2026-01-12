import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ArtistRequestForm from '@/components/future/ArtistRequestForm';
import { api } from '@/services/api';

// In a real app, this would be server-side data fetching
const FutureProjectsPage = async () => {
    // We are simulating fetching data for the chart/research
    const votes = await api.getArtistVotes();

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
                        Future Projects
                    </h1>
                    <p className="text-gray-400">Help shape the future of LeayDoDee Studio.</p>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Voting/Request Form */}
                    <ArtistRequestForm />

                    {/* Voting Results / Research Data */}
                    <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Community Wishlist</h3>
                        <div className="space-y-4">
                            {votes.map((vote, index) => (
                                <div key={index}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">{vote.artistName}</span>
                                        <span className="text-pink-500 font-bold">{vote.votes} votes</span>
                                    </div>
                                    <div className="w-full bg-gray-900 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                                            style={{ width: `${(vote.votes / 2000) * 100}%` }} // Simplified percentage
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 p-4 bg-gray-900/50 rounded-xl border border-dashed border-gray-700">
                            <h4 className="text-sm font-bold text-gray-400 mb-2">Research Data (JSON)</h4>
                            <pre className="text-xs text-gray-500 overflow-x-auto">
                                {JSON.stringify(votes, null, 2)}
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Other Future Sections */}
                <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Upcoming Surveys</h2>
                    <p className="text-gray-500">Stay tuned for new polls on Series Themes and Merch Designs.</p>
                </div>
            </div>
        </MainLayout>
    );
};

export default FutureProjectsPage;
