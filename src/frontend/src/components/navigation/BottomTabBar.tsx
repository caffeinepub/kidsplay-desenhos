import { useNavigate, useRouterState } from '@tanstack/react-router';
import { Home, Heart, User } from 'lucide-react';

export default function BottomTabBar() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const tabs = [
    { id: 'home', label: 'Início', icon: Home, path: '/home' },
    { id: 'favorites', label: 'Favoritos', icon: Heart, path: '/favorites' },
    { id: 'profile', label: 'Perfil', icon: User, path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t-4 border-border shadow-kid-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-around items-center h-20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentPath === tab.path;
            
            return (
              <button
                key={tab.id}
                onClick={() => navigate({ to: tab.path })}
                className={`flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-2xl transition-all ${
                  isActive 
                    ? 'bg-primary text-primary-foreground scale-110 shadow-kid' 
                    : 'text-muted-foreground hover:text-foreground hover:scale-105'
                }`}
              >
                <Icon className={`w-7 h-7 ${isActive ? 'animate-wiggle' : ''}`} />
                <span className="text-xs font-bold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
