import { useState } from 'react';
import { useCreateProfile } from '../../hooks/useQueries';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ProfileSetupModal() {
  const [name, setName] = useState('');
  const createProfileMutation = useCreateProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error('Por favor, digite um nome');
      return;
    }

    try {
      await createProfileMutation.mutateAsync(name.trim());
      toast.success('Perfil criado com sucesso! 🎉');
    } catch (err) {
      toast.error('Erro ao criar perfil');
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent className="sm:max-w-md rounded-3xl border-4" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-3xl font-black text-center">
            Bem-vindo! 🎉
          </DialogTitle>
          <DialogDescription className="text-center text-lg">
            Como você gostaria de ser chamado?
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-lg font-bold">
              Seu nome:
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome"
              className="h-14 text-lg rounded-2xl border-4"
              maxLength={30}
              autoFocus
            />
          </div>
          <Button
            type="submit"
            disabled={createProfileMutation.isPending || !name.trim()}
            className="w-full h-14 text-xl font-black rounded-2xl shadow-kid"
          >
            {createProfileMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Criando...
              </>
            ) : (
              'Começar! 🚀'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
