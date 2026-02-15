import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import SplashScreen from './routes/SplashScreen';
import HomeScreen from './routes/HomeScreen';
import FavoritesScreen from './routes/FavoritesScreen';
import ProfileScreen from './routes/ProfileScreen';
import PlayerScreen from './routes/PlayerScreen';
import PremiumScreen from './routes/PremiumScreen';
import PrivacyPolicyScreen from './routes/PrivacyPolicyScreen';
import AdminPanel from './routes/admin/AdminPanel';
import AuthGate from './components/auth/AuthGate';
import AppShell from './routes/AppShell';
import ProfileSetupModal from './components/profile/ProfileSetupModal';
import AdminGuard from './components/admin/AdminGuard';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

const rootRoute = createRootRoute({
  component: () => <Outlet />
});

const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SplashScreen
});

function AppShellWrapper() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <AuthGate>
      {showProfileSetup && <ProfileSetupModal />}
      <AppShell />
    </AuthGate>
  );
}

const appShellRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: AppShellWrapper
});

const homeRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: '/home',
  component: HomeScreen
});

const favoritesRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: '/favorites',
  component: FavoritesScreen
});

const profileRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: '/profile',
  component: ProfileScreen
});

const playerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/player/$cartoonId',
  component: PlayerScreen
});

const premiumRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/premium',
  component: PremiumScreen
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: PrivacyPolicyScreen
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <AdminGuard>
      <AdminPanel />
    </AdminGuard>
  )
});

const routeTree = rootRoute.addChildren([
  splashRoute,
  appShellRoute.addChildren([homeRoute, favoritesRoute, profileRoute]),
  playerRoute,
  premiumRoute,
  privacyRoute,
  adminRoute
]);

const router = createRouter({ routeTree, defaultPreload: 'intent' });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
