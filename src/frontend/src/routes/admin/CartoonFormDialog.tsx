import { useState, useEffect } from 'react';
import { useAddCartoon, useUpdateCartoon } from '../../hooks/useQueries';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Cartoon } from '../../backend';

interface CartoonFormDialogProps {
  open: boolean;
  onClose: () => void;
  cartoonId?: string;
  initialData?: Cartoon;
}

export default function CartoonFormDialog({ open, onClose, cartoonId, initialData }: CartoonFormDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnailPath, setThumbnailPath] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [category, setCategory] = useState('');
  const [isPremium, setIsPremium] = useState(false);

  const addMutation = useAddCartoon();
  const updateMutation = useUpdateCartoon();

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setThumbnailPath(initialData.thumbnailPath);
      setVideoUrl(initialData.videoUrl);
      setCategory(initialData.category);
      setIsPremium(initialData.isPremiumExclusiveContent);
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !videoUrl.trim()) {
      toast.error('Título e URL do vídeo são obrigatórios');
      return;
    }

    try {
      const params = {
        title: title.trim(),
        description: description.trim(),
        thumbnailPath: thumbnailPath.trim(),
        videoUrl: videoUrl.trim(),
        category: category.trim() || 'Geral',
        isPremiumExclusiveContent: isPremium,
      };

      if (cartoonId) {
        await updateMutation.mutateAsync({ id: cartoonId, ...params });
        toast.success('Desenho atualizado com sucesso!');
      } else {
        await addMutation.mutateAsync(params);
        toast.success('Desenho adicionado com sucesso!');
      }
      onClose();
    } catch (err) {
      toast.error('Erro ao salvar desenho');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl rounded-3xl border-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black">
            {cartoonId ? 'Editar Desenho' : 'Adicionar Desenho'}
          </DialogTitle>
          <DialogDescription className="text-lg">
            Preencha os dados do desenho
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-lg font-bold">
              Título *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nome do desenho"
              className="h-12 text-lg rounded-2xl border-4"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-lg font-bold">
              Descrição
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição do desenho"
              className="min-h-24 text-lg rounded-2xl border-4"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="videoUrl" className="text-lg font-bold">
              URL do Vídeo *
            </Label>
            <Input
              id="videoUrl"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://exemplo.com/video.mp4"
              className="h-12 text-lg rounded-2xl border-4"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="thumbnailPath" className="text-lg font-bold">
              URL da Thumbnail
            </Label>
            <Input
              id="thumbnailPath"
              value={thumbnailPath}
              onChange={(e) => setThumbnailPath(e.target.value)}
              placeholder="https://exemplo.com/thumbnail.jpg"
              className="h-12 text-lg rounded-2xl border-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-lg font-bold">
              Categoria
            </Label>
            <Input
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Ex: Aventura, Comédia, Educativo"
              className="h-12 text-lg rounded-2xl border-4"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-2xl border-4">
            <div>
              <Label htmlFor="premium" className="text-lg font-bold cursor-pointer">
                Conteúdo Premium
              </Label>
              <p className="text-sm text-muted-foreground">
                Apenas assinantes podem assistir
              </p>
            </div>
            <Switch
              id="premium"
              checked={isPremium}
              onCheckedChange={setIsPremium}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 h-14 text-lg font-bold rounded-2xl"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={addMutation.isPending || updateMutation.isPending}
              className="flex-1 h-14 text-lg font-black rounded-2xl shadow-kid"
            >
              {(addMutation.isPending || updateMutation.isPending) ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                cartoonId ? 'Atualizar' : 'Adicionar'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
