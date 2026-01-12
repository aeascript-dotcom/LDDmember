import React, { useState } from 'react';
import { X, Chrome } from 'lucide-react'; // Chrome as Google placeholder
import SignupForm from './SignupForm';
import { useMember } from '../../context/MemberContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [view, setView] = useState<'login' | 'signup'>('login');
  const { login } = useMember();

  if (!isOpen) return null;

  const handleLogin = async () => {
      await login();
      onClose();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#111] border border-gray-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
        >
          <X size={24} />
        </button>

        {/* Content */}
        <div className="p-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
                    {view === 'login' ? 'Welcome Back' : 'Join the Club'}
                </h2>
                <p className="text-gray-400 text-sm">
                    {view === 'login' ? 'Access your exclusive content' : 'Become a member of LeayDoDee Studio'}
                </p>
            </div>

            {view === 'login' ? (
                <div className="space-y-4">
                     <button
                        onClick={handleLogin}
                        className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-200 transition"
                     >
                        <Chrome size={20} />
                        Continue with Google
                     </button>
                     <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-800"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-[#111] px-2 text-gray-500">Or continue with email</span>
                        </div>
                     </div>
                     {/* Placeholder email login */}
                     <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
                        <input type="email" placeholder="Email" className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition" />
                        <input type="password" placeholder="Password" className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition" />
                        <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition shadow-lg shadow-pink-500/20">
                            Log In
                        </button>
                     </form>
                </div>
            ) : (
                <SignupForm onComplete={onClose} />
            )}

            <div className="mt-6 text-center text-sm text-gray-500">
                {view === 'login' ? (
                    <>
                        Don&apos;t have an account?{' '}
                        <button onClick={() => setView('signup')} className="text-pink-500 hover:underline font-medium">
                            Sign Up
                        </button>
                    </>
                ) : (
                    <>
                        Already have an account?{' '}
                        <button onClick={() => setView('login')} className="text-pink-500 hover:underline font-medium">
                            Log In
                        </button>
                    </>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
