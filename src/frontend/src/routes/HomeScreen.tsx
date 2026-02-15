import { useState, useMemo } from 'react';
import { useGetAllCartoons, useGetCallerUserProfile } from '../hooks/useQueries';
import CartoonCard from '../components/cartoons/CartoonCard';
import AdBannerPlaceholder from '../components/ads/AdBannerPlaceholder';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

export default function HomeScreen() {
  const { data: cartoons, isLoading } = useGetAllCartoons();
  const { data: userProfile } = useGetCallerUserProfile();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    if (!cartoons) return ['all'];
    const cats = new Set(cartoons.map(([_, cartoon]) => cartoon.category));
    return ['all', ...Array.from(cats).sort()];
  }, [cartoons]);

  const filteredCartoons = useMemo(() => {
    if (!cartoons) return [];
    if (selectedCategory === 'all') return cartoons;
    return cartoons.filter(([_, cartoon]) => cartoon.category === selectedCategory);
  }, [cartoons, selectedCategory]);

  const isPremium = userProfile?.isPremium ?? false;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="bg-primary text-primary-foreground py-6 px-4 shadow-kid-lg">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center">
            🎬 Meus Desenhos
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <label className="block text-lg font-bold mb-2 text-foreground">
            Escolha uma categoria:
          </label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-64 h-14 text-lg font-bold rounded-2xl border-4 border-primary shadow-kid">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-lg font-semibold">
                  {cat === 'all' ? '🌟 Todos' : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {!isPremium && <AdBannerPlaceholder />}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCartoons.map(([id, cartoon]) => (
              <CartoonCard key={id} id={id} cartoon={cartoon} />
            ))}
          </div>
        )}

        {!isLoading && filteredCartoons.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl font-bold text-muted-foreground">
              Nenhum desenho encontrado 😢
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
