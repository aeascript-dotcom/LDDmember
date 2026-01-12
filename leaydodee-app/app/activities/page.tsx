import React from 'react';
import MainLayout from '@/components/layout/MainLayout';

const ActivitiesPage = () => {
    return (
        <MainLayout>
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
                    Activities
                </h1>
                <p className="text-gray-400 max-w-md">
                    Participate in exclusive contests, games, and quizzes to earn points and win prizes.
                </p>
                <div className="mt-8 p-6 bg-[#111] border border-gray-800 rounded-xl">
                    <span className="text-pink-500 font-bold">Coming Soon</span>
                </div>
            </div>
        </MainLayout>
    );
};

export default ActivitiesPage;
