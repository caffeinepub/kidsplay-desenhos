import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate({ to: '/home' });
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent overflow-hidden relative">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="/assets/generated/kidsplay-splash-bg.dim_1170x2532.png" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-10 flex flex-col items-center animate-scale-in">
        <div className="animate-bounce-gentle">
          <img 
            src="/assets/generated/kidsplay-logo.dim_512x512.png" 
            alt="KidsPlay Logo" 
            className="w-48 h-48 drop-shadow-2xl"
          />
        </div>
        
        <h1 className="mt-8 text-5xl md:text-6xl font-black text-white drop-shadow-lg text-center">
          KidsPlay Desenhos
        </h1>
        
        <div className="mt-8 flex gap-2">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}
