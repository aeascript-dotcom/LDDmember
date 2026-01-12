"use client";

import React, { useState } from 'react';
import { api } from '../../services/api';

const ArtistRequestForm = () => {
    const [artistName, setArtistName] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (artistName.trim()) {
            await api.submitArtistRequest(artistName);
            setSubmitted(true);
            setArtistName('');
            setTimeout(() => setSubmitted(false), 3000);
        }
    };

    return (
        <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-2">Research & Development</h3>
            <p className="text-gray-400 text-sm mb-4">
                We value your input. Which artist do you want to see collaborate with LeayDoDee next?
            </p>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    placeholder="Enter Artist Name..."
                    className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-pink-500 transition"
                />
                <button
                    type="submit"
                    disabled={!artistName.trim()}
                    className="bg-white text-black font-bold px-6 py-2 rounded-xl hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Vote
                </button>
            </form>

            {submitted && (
                <div className="mt-2 text-green-400 text-sm font-medium animate-pulse">
                    Thank you! Your request has been recorded.
                </div>
            )}
        </div>
    );
};

export default ArtistRequestForm;
