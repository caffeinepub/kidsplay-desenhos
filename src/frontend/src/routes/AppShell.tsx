import { Outlet } from '@tanstack/react-router';
import BottomTabBar from '../components/navigation/BottomTabBar';

export default function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 pb-20 overflow-y-auto">
        <Outlet />
      </main>
      <BottomTabBar />
    </div>
  );
}
