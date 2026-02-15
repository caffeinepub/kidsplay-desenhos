import { useGetCallerUserProfile } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Crown, LogOut, Shield, FileText } from 'lucide-react';
import { Loader2 } from 'lucide-react';

export default function ProfileScreen() {
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  const handleManageSubscription = () => {
    navigate({ to: '/premium' });
  };

  const handlePrivacyPolicy = () => {
    navigate({ to: '/privacy' });
  };

  const isPremium = userProfile?.isPremium ?? false;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="bg-secondary text-secondary-foreground py-6 px-4 shadow-kid-lg">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center flex items-center justify-center gap-3">
            <User className="w-10 h-10" />
            Meu Perfil
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
          <CardHeader className={`${isPremium ? 'bg-gradient-to-r from-accent to-primary' : 'bg-muted'} text-center py-8`}>
            <div className="flex justify-center mb-4">
              {isPremium ? (
                <Crown className="w-20 h-20 text-secondary animate-bounce-gentle" />
              ) : (
                <User className="w-20 h-20 text-muted-foreground" />
              )}
            </div>
            <CardTitle className={`text-3xl font-black ${isPremium ? 'text-white' : 'text-foreground'}`}>
              {userProfile?.name || 'Usuário'}
            </CardTitle>
            <CardDescription className={isPremium ? 'text-white/90' : ''}>
              {identity?.getPrincipal().toString().slice(0, 20)}...
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            <div className="text-center">
              <p className="text-lg font-bold mb-2">Status da Conta:</p>
              <Badge 
                variant={isPremium ? 'default' : 'secondary'} 
                className={`text-xl px-6 py-2 rounded-full font-black ${
                  isPremium ? 'bg-accent text-accent-foreground' : ''
                }`}
              >
                {isPremium ? '👑 Premium' : '🆓 Gratuito'}
              </Badge>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleManageSubscription}
                className="w-full h-16 text-xl font-black rounded-2xl shadow-kid"
                variant={isPremium ? 'outline' : 'default'}
              >
                {isPremium ? '⚙️ Gerenciar Assinatura' : '⭐ Assinar Premium'}
              </Button>

              <Button
                onClick={handlePrivacyPolicy}
                variant="outline"
                className="w-full h-14 text-lg font-bold rounded-2xl"
              >
                <FileText className="w-5 h-5 mr-2" />
                Política de Privacidade
              </Button>

              <Button
                onClick={handleLogout}
                variant="destructive"
                className="w-full h-14 text-lg font-bold rounded-2xl"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Sair
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
