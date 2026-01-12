import React, { useState } from 'react';
import { useMember } from '../../context/MemberContext';

interface SignupFormProps {
    onComplete: () => void;
}

const SignupForm = ({ onComplete }: SignupFormProps) => {
    const { register } = useMember();
    const [formData, setFormData] = useState({
        country: '',
        gender: '',
        birthYear: '',
        interests: [] as string[]
    });

    const interestsOptions = ['K-Pop', 'T-Pop', 'Horror', 'Survival Shows'];

    const toggleInterest = (interest: string) => {
        setFormData(prev => {
            if (prev.interests.includes(interest)) {
                return { ...prev, interests: prev.interests.filter(i => i !== interest) };
            } else {
                return { ...prev, interests: [...prev.interests, interest] };
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await register(formData);
        onComplete();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <select
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition w-full"
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                    required
                >
                    <option value="" disabled>Country</option>
                    <option value="Thailand">Thailand</option>
                    <option value="South Korea">South Korea</option>
                    <option value="Taiwan">Taiwan</option>
                    <option value="Cambodia">Cambodia</option>
                    <option value="Other">Other</option>
                </select>

                <select
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition w-full"
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    required
                >
                    <option value="" disabled>Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary">Non-binary</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                </select>
            </div>

            <input
                type="number"
                placeholder="Birth Year (YYYY)"
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
                value={formData.birthYear}
                onChange={(e) => setFormData({...formData, birthYear: e.target.value})}
                required
                min="1900"
                max={new Date().getFullYear()}
            />

            <div>
                <label className="block text-sm text-gray-400 mb-2">Special Interests</label>
                <div className="flex flex-wrap gap-2">
                    {interestsOptions.map(interest => (
                        <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                                formData.interests.includes(interest)
                                ? 'bg-pink-500/20 border-pink-500 text-pink-400'
                                : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600'
                            }`}
                        >
                            {interest}
                        </button>
                    ))}
                </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition shadow-lg shadow-pink-500/20 mt-2">
                Join Now
            </button>
        </form>
    );
};

export default SignupForm;
