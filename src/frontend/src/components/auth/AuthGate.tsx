import { ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, LogIn } from 'lucide-react';

interface AuthGateProps {
  children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const { identity, login, loginStatus } = useInternetIdentity();

  if (loginStatus === 'initializing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent">
        <Loader2 className="w-16 h-16 animate-spin text-white" />
      </div>
    );
  }

  if (!identity) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent p-4">
        <Card className="max-w-md w-full shadow-kid-lg border-4 rounded-3xl">
          <CardHeader className="text-center py-8">
            <div className="mb-4">
              <img 
                src="/assets/generated/kidsplay-logo.dim_512x512.png" 
                alt="KidsPlay Logo" 
                className="w-32 h-32 mx-auto animate-bounce-gentle"
              />
            </div>
            <CardTitle className="text-4xl font-black text-foreground mb-2">
              KidsPlay Desenhos
            </CardTitle>
            <CardDescription className="text-lg">
              Diversão garantida para as crianças! 🎉
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Button
              onClick={login}
              disabled={loginStatus === 'logging-in'}
              className="w-full h-16 text-2xl font-black rounded-2xl shadow-kid-lg"
            >
              {loginStatus === 'logging-in' ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  <LogIn className="w-6 h-6 mr-2" />
                  Entrar
                </>
              )}
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-4">
              Seguro e protegido para crianças
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
