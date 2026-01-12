"use client";

import React, { useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Profile from '@/components/dashboard/Profile';
import Wallet from '@/components/dashboard/Wallet';
import { useMember } from '@/context/MemberContext';
import { useRouter } from 'next/navigation';

const DashboardPage = () => {
    const { user, tickets, merch, isLoading } = useMember();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            // Redirect or show login prompt
            // For now, we just show a message or let the layout handle auth prompt
        }
    }, [user, isLoading, router]);

    if (isLoading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;

    if (!user) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Members Only Area</h2>
                    <p className="text-gray-400 mb-8">Please log in to access your studio.</p>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">My Studio</h1>
                    <p className="text-gray-400">Manage your collection, tickets, and rewards.</p>
                </header>

                <Profile user={user} merch={merch} />

                <Wallet tickets={tickets} />
            </div>
        </MainLayout>
    );
};

export default DashboardPage;
