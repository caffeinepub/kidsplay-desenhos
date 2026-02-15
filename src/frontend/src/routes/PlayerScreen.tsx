import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetCartoon, useGetCallerUserProfile, useFavoriteCartoon, useUnfavoriteCartoon, useGetFavoriteCartoons } from '../hooks/useQueries';
import AdInterstitialPlaceholder from '../components/ads/AdInterstitialPlaceholder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Heart, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PlayerScreen() {
  const { cartoonId } = useParams({ from: '/player/$cartoonId' });
  const navigate = useNavigate();
  const { data: cartoon, isLoading, error } = useGetCartoon(cartoonId);
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: favorites } = useGetFavoriteCartoons();
  const favoriteMutation = useFavoriteCartoon();
  const unfavoriteMutation = useUnfavoriteCartoon();
  
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  const isPremium = userProfile?.isPremium ?? false;
  const isFavorited = favorites?.some(fav => fav.title === cartoon?.title) ?? false;

  useEffect(() => {
    if (cartoon && !isPremium) {
      setShowInterstitial(true);
    } else if (cartoon && isPremium) {
      setCanPlay(true);
    }
  }, [cartoon, isPremium]);

  useEffect(() => {
    if (error) {
      const errorMessage = (error as Error).message;
      if (errorMessage.includes('Premium content requires premium subscription')) {
        toast.error('Este conteúdo é exclusivo para assinantes Premium!');
        navigate({ to: '/premium' });
      } else {
        toast.error('Erro ao carregar o desenho');
        navigate({ to: '/home' });
      }
    }
  }, [error, navigate]);

  const handleBack = () => {
    navigate({ to: '/home' });
  };

  const handleToggleFavorite = async () => {
    try {
      if (isFavorited) {
        await unfavoriteMutation.mutateAsync(cartoonId);
        toast.success('Removido dos favoritos! 💔');
      } else {
        await favoriteMutation.mutateAsync(cartoonId);
        toast.success('Adicionado aos favoritos! ❤️');
      }
    } catch (err) {
      toast.error('Erro ao atualizar favoritos');
    }
  };

  const handleInterstitialComplete = () => {
    setShowInterstitial(false);
    setCanPlay(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!cartoon) {
    return null;
  }

  if (showInterstitial) {
    return <AdInterstitialPlaceholder onComplete={handleInterstitialComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        <div className="mb-4 flex gap-3">
          <Button
            onClick={handleBack}
            variant="outline"
            size="lg"
            className="rounded-2xl font-bold shadow-kid"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>
          
          <Button
            onClick={handleToggleFavorite}
            variant={isFavorited ? 'default' : 'outline'}
            size="lg"
            className="rounded-2xl font-bold shadow-kid"
            disabled={favoriteMutation.isPending || unfavoriteMutation.isPending}
          >
            <Heart className={`w-5 h-5 mr-2 ${isFavorited ? 'fill-current' : ''}`} />
            {isFavorited ? 'Favoritado' : 'Favoritar'}
          </Button>
        </div>

        <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
          <CardContent className="p-0">
            {canPlay && (
              <div className="aspect-video bg-black">
                <video
                  controls
                  autoPlay
                  className="w-full h-full"
                  src={cartoon.videoUrl}
                >
                  Seu navegador não suporta vídeos.
                </video>
              </div>
            )}
          </CardContent>

          <CardHeader className="p-6">
            <CardTitle className="text-3xl font-black text-foreground">
              {cartoon.title}
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              {cartoon.description}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
