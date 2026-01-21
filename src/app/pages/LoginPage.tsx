import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '@/app/context/AuthContext';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await signIn(email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || '로그인에 실패했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 bg-[#1a1a1a] border border-white/10 rounded-sm">
        <h2 className={`${FONTS.serif} text-3xl mb-8 text-center text-[#c57637]`}>관리자 로그인</h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className={`block text-xs uppercase tracking-widest text-gray-500 mb-2 ${FONTS.sans}`}>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#222] border border-white/10 p-3 focus:outline-none focus:border-[#c57637] transition-colors text-white"
              placeholder="admin@sowol.com"
            />
          </div>
          
          <div>
            <label className={`block text-xs uppercase tracking-widest text-gray-500 mb-2 ${FONTS.sans}`}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#222] border border-white/10 p-3 focus:outline-none focus:border-[#c57637] transition-colors text-white"
              placeholder="password"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className={`w-full bg-[#c57637] hover:bg-[#b0652e] text-white p-3 uppercase tracking-widest text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${FONTS.sans}`}
          >
            {isLoading ? '로그인 중...' : 'Login'}
          </button>
        </form>
        
        <div className="mt-6 text-center">
            <button onClick={() => navigate('/')} className="text-xs text-gray-500 hover:text-white underline">
                Back to Website
            </button>
        </div>
      </div>
    </div>
  );
};
