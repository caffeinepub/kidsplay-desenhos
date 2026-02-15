import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X } from 'lucide-react';

interface AdInterstitialPlaceholderProps {
  onComplete: () => void;
}

export default function AdInterstitialPlaceholder({ onComplete }: AdInterstitialPlaceholderProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full shadow-kid-lg border-4 rounded-3xl">
        <CardHeader className="bg-muted text-center py-6">
          <CardTitle className="text-2xl font-black text-foreground">
            📢 Anúncio
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center space-y-6">
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-12 border-4 border-dashed border-border">
            <p className="text-lg font-bold text-muted-foreground">
              Espaço para Anúncio
            </p>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Assine Premium para assistir sem anúncios
          </p>

          <Button
            onClick={onComplete}
            disabled={countdown > 0}
            className="w-full h-14 text-xl font-black rounded-2xl shadow-kid"
          >
            {countdown > 0 ? (
              `Aguarde ${countdown}s...`
            ) : (
              <>
                <X className="w-5 h-5 mr-2" />
                Continuar
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
