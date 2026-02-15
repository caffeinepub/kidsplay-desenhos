import { useGetFavoriteCartoons, useGetAllCartoons } from '../hooks/useQueries';
import CartoonCard from '../components/cartoons/CartoonCard';
import { Loader2, Heart } from 'lucide-react';

export default function FavoritesScreen() {
  const { data: favorites, isLoading } = useGetFavoriteCartoons();
  const { data: allCartoons } = useGetAllCartoons();

  const favoritesWithIds = favorites?.map((cartoon) => {
    const entry = allCartoons?.find(([_, c]) => c.title === cartoon.title);
    return { id: entry?.[0] || '', cartoon };
  }) || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="bg-accent text-accent-foreground py-6 px-4 shadow-kid-lg">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center flex items-center justify-center gap-3">
            <Heart className="w-10 h-10 fill-current" />
            Meus Favoritos
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-accent" />
          </div>
        ) : favoritesWithIds.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <p className="text-2xl font-bold text-muted-foreground mb-2">
              Você ainda não tem favoritos
            </p>
            <p className="text-lg text-muted-foreground">
              Adicione desenhos aos favoritos para vê-los aqui! ⭐
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoritesWithIds.map(({ id, cartoon }) => (
              <CartoonCard key={id} id={id} cartoon={cartoon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
