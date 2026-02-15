import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetCallerUserProfile, useUpgradeToPremium, useDowngradeFromPremium } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Crown, Check, Sparkles, Zap, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { SubscriptionType } from '../backend';

export default function PremiumScreen() {
  const navigate = useNavigate();
  const { data: userProfile } = useGetCallerUserProfile();
  const upgradeMutation = useUpgradeToPremium();
  const downgradeMutation = useDowngradeFromPremium();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');

  const isPremium = userProfile?.isPremium ?? false;

  const handleUpgrade = async () => {
    try {
      const subscriptionType = selectedPlan === 'monthly' 
        ? SubscriptionType.monthly 
        : SubscriptionType.yearly;
      
      await upgradeMutation.mutateAsync(subscriptionType);
      toast.success('🎉 Bem-vindo ao Premium!');
      navigate({ to: '/home' });
    } catch (err) {
      toast.error('Erro ao processar assinatura');
    }
  };

  const handleDowngrade = async () => {
    try {
      await downgradeMutation.mutateAsync();
      toast.success('Assinatura cancelada');
      navigate({ to: '/profile' });
    } catch (err) {
      toast.error('Erro ao cancelar assinatura');
    }
  };

  const benefits = [
    { icon: <Zap className="w-8 h-8" />, text: 'Sem anúncios' },
    { icon: <Sparkles className="w-8 h-8" />, text: 'Conteúdo exclusivo' },
    { icon: <Crown className="w-8 h-8" />, text: 'Acesso antecipado' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-primary to-secondary">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          onClick={() => navigate({ to: '/profile' })}
          variant="outline"
          size="lg"
          className="mb-6 rounded-2xl font-bold bg-white/90 hover:bg-white"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar
        </Button>

        <div className="text-center mb-8">
          <Crown className="w-24 h-24 mx-auto mb-4 text-secondary animate-bounce-gentle" />
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-lg">
            KidsPlay Premium
          </h1>
          <p className="text-xl text-white/90 font-bold">
            Diversão sem limites para as crianças! 🎉
          </p>
        </div>

        <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden mb-6">
          <CardHeader className="bg-gradient-to-r from-secondary to-accent text-center py-8">
            <CardTitle className="text-3xl font-black text-foreground">
              Benefícios Premium
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3 text-primary">
                    {benefit.icon}
                  </div>
                  <p className="text-xl font-bold text-foreground">{benefit.text}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {!isPremium ? (
          <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
            <CardHeader className="bg-muted text-center py-6">
              <CardTitle className="text-2xl font-black text-foreground">
                Escolha seu plano
              </CardTitle>
              <CardDescription className="text-lg">
                Selecione a melhor opção para você
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <RadioGroup value={selectedPlan} onValueChange={(val) => setSelectedPlan(val as 'monthly' | 'yearly')}>
                <div className="space-y-4">
                  <div className={`flex items-center space-x-4 p-6 rounded-2xl border-4 cursor-pointer transition-all ${
                    selectedPlan === 'monthly' ? 'border-primary bg-primary/10' : 'border-border'
                  }`}>
                    <RadioGroupItem value="monthly" id="monthly" />
                    <Label htmlFor="monthly" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-black text-foreground">Mensal</p>
                          <p className="text-muted-foreground">Renovação mensal</p>
                        </div>
                        <Badge className="text-xl px-4 py-2 font-black">R$ 9,90/mês</Badge>
                      </div>
                    </Label>
                  </div>

                  <div className={`flex items-center space-x-4 p-6 rounded-2xl border-4 cursor-pointer transition-all relative ${
                    selectedPlan === 'yearly' ? 'border-accent bg-accent/10' : 'border-border'
                  }`}>
                    <Badge className="absolute -top-3 -right-3 bg-accent text-accent-foreground font-black">
                      Economize 20%
                    </Badge>
                    <RadioGroupItem value="yearly" id="yearly" />
                    <Label htmlFor="yearly" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-black text-foreground">Anual</p>
                          <p className="text-muted-foreground">Renovação anual</p>
                        </div>
                        <Badge className="text-xl px-4 py-2 font-black bg-accent text-accent-foreground">
                          R$ 95,00/ano
                        </Badge>
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>

              <Button
                onClick={handleUpgrade}
                disabled={upgradeMutation.isPending}
                className="w-full h-16 text-2xl font-black rounded-2xl mt-8 shadow-kid-lg bg-gradient-to-r from-accent to-primary hover:opacity-90"
              >
                {upgradeMutation.isPending ? 'Processando...' : '🚀 Assinar Agora'}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-accent to-primary text-center py-8">
              <Crown className="w-16 h-16 mx-auto mb-4 text-secondary" />
              <CardTitle className="text-3xl font-black text-white">
                Você já é Premium! 🎉
              </CardTitle>
              <CardDescription className="text-white/90 text-lg">
                Aproveite todos os benefícios
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <Button
                onClick={handleDowngrade}
                disabled={downgradeMutation.isPending}
                variant="outline"
                className="w-full h-14 text-xl font-bold rounded-2xl"
              >
                {downgradeMutation.isPending ? 'Processando...' : 'Cancelar Assinatura'}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
