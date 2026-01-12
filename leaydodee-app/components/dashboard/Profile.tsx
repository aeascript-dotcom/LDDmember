import React from 'react';
import { User, MerchItem } from '../../types';
import { Crown, Package } from 'lucide-react';

interface ProfileProps {
    user: User;
    merch: MerchItem[];
}

const Profile = ({ user, merch }: ProfileProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* User Info Card */}
            <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 md:col-span-2 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-pink-500 shadow-lg shadow-pink-500/20">
                     <img src={user.avatarUrl || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-center sm:text-left flex-1">
                    <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                    <p className="text-gray-400 text-sm mb-4">{user.email}</p>

                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        {user.specialInterests?.map(interest => (
                            <span key={interest} className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-xs text-gray-300">
                                {interest}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                    <Crown size={24} className="text-yellow-400 mb-1" />
                    <span className="text-2xl font-bold text-white">{user.points.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Points</span>
                </div>
            </div>

            {/* Merch Collection */}
            <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Package size={20} className="text-blue-400" />
                    Collection
                </h3>
                <div className="flex-1 overflow-y-auto max-h-[200px] space-y-3 custom-scrollbar">
                    {merch.length === 0 ? (
                        <p className="text-gray-500 text-sm">No items collected yet.</p>
                    ) : (
                        merch.map(item => (
                            <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-900 rounded-lg">
                                <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded bg-black object-cover" />
                                <div>
                                    <p className="text-sm font-medium text-gray-200">{item.name}</p>
                                    <p className="text-xs text-gray-500">{new Date(item.purchaseDate).toLocaleDateString()}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
