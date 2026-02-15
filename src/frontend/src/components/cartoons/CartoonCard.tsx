import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Crown } from 'lucide-react';
import type { Cartoon } from '../../backend';

interface CartoonCardProps {
  id: string;
  cartoon: Cartoon;
}

export default function CartoonCard({ id, cartoon }: CartoonCardProps) {
  const navigate = useNavigate();

  const handleWatch = () => {
    navigate({ to: '/player/$cartoonId', params: { cartoonId: id } });
  };

  return (
    <Card className="shadow-kid hover:shadow-kid-lg transition-all hover:scale-105 border-4 rounded-3xl overflow-hidden cursor-pointer group">
      <CardHeader className="p-0 relative">
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          {cartoon.thumbnailPath ? (
            <img 
              src={cartoon.thumbnailPath} 
              alt={cartoon.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Play className="w-16 h-16 text-primary/40" />
          )}
        </div>
        {cartoon.isPremiumExclusiveContent && (
          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground font-black text-sm px-3 py-1 shadow-kid">
            <Crown className="w-4 h-4 mr-1" />
            Premium
          </Badge>
        )}
      </CardHeader>
      
      <CardContent className="p-4">
        <CardTitle className="text-xl font-black text-foreground line-clamp-2 mb-2">
          {cartoon.title}
        </CardTitle>
        <Badge variant="secondary" className="font-bold">
          {cartoon.category}
        </Badge>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleWatch}
          className="w-full h-12 text-lg font-black rounded-2xl shadow-kid group-hover:scale-105 transition-transform"
        >
          <Play className="w-5 h-5 mr-2" />
          Assistir
        </Button>
      </CardFooter>
    </Card>
  );
}
