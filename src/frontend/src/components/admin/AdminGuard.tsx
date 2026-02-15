import { ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useIsCallerAdmin } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShieldAlert, ArrowLeft } from 'lucide-react';

interface AdminGuardProps {
  children: ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { data: isAdmin, isLoading } = useIsCallerAdmin();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted p-4">
        <Card className="max-w-md w-full shadow-kid-lg border-4 rounded-3xl">
          <CardHeader className="text-center py-8 bg-destructive/10">
            <ShieldAlert className="w-16 h-16 mx-auto mb-4 text-destructive" />
            <CardTitle className="text-3xl font-black text-foreground">
              Acesso Negado
            </CardTitle>
            <CardDescription className="text-lg">
              Você não tem permissão para acessar esta área
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Button
              onClick={() => navigate({ to: '/home' })}
              className="w-full h-14 text-xl font-black rounded-2xl shadow-kid"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar para Início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
