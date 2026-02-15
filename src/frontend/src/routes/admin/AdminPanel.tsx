import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllCartoons, useRemoveCartoon } from '../../hooks/useQueries';
import CartoonFormDialog from './CartoonFormDialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Pencil, Trash2, Loader2, Crown } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function AdminPanel() {
  const navigate = useNavigate();
  const { data: cartoons, isLoading } = useGetAllCartoons();
  const removeMutation = useRemoveCartoon();
  const [editingCartoon, setEditingCartoon] = useState<{ id: string; cartoon: any } | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    try {
      await removeMutation.mutateAsync(id);
      toast.success('Desenho removido com sucesso!');
      setDeleteConfirm(null);
    } catch (err) {
      toast.error('Erro ao remover desenho');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="bg-primary text-primary-foreground py-6 px-4 shadow-kid-lg">
        <div className="container mx-auto flex items-center justify-between">
          <Button
            onClick={() => navigate({ to: '/home' })}
            variant="secondary"
            size="lg"
            className="rounded-2xl font-bold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>
          <h1 className="text-3xl md:text-4xl font-black">
            🛠️ Painel Admin
          </h1>
          <div className="w-32" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="shadow-kid-lg border-4 rounded-3xl overflow-hidden">
          <CardHeader className="bg-muted">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl font-black">
                Gerenciar Desenhos
              </CardTitle>
              <Button
                onClick={() => setShowAddDialog(true)}
                size="lg"
                className="rounded-2xl font-bold shadow-kid"
              >
                <Plus className="w-5 h-5 mr-2" />
                Adicionar Desenho
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-black">Título</TableHead>
                      <TableHead className="font-black">Categoria</TableHead>
                      <TableHead className="font-black">Status</TableHead>
                      <TableHead className="font-black text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cartoons?.map(([id, cartoon]) => (
                      <TableRow key={id}>
                        <TableCell className="font-bold">{cartoon.title}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{cartoon.category}</Badge>
                        </TableCell>
                        <TableCell>
                          {cartoon.isPremiumExclusiveContent ? (
                            <Badge className="bg-accent text-accent-foreground">
                              <Crown className="w-3 h-3 mr-1" />
                              Premium
                            </Badge>
                          ) : (
                            <Badge variant="outline">Gratuito</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              onClick={() => setEditingCartoon({ id, cartoon })}
                              variant="outline"
                              size="sm"
                              className="rounded-xl"
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={() => setDeleteConfirm(id)}
                              variant="destructive"
                              size="sm"
                              className="rounded-xl"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {showAddDialog && (
        <CartoonFormDialog
          open={showAddDialog}
          onClose={() => setShowAddDialog(false)}
        />
      )}

      {editingCartoon && (
        <CartoonFormDialog
          open={true}
          onClose={() => setEditingCartoon(null)}
          cartoonId={editingCartoon.id}
          initialData={editingCartoon.cartoon}
        />
      )}

      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent className="rounded-3xl border-4">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">
              Confirmar exclusão
            </AlertDialogTitle>
            <AlertDialogDescription className="text-lg">
              Tem certeza que deseja remover este desenho? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-2xl font-bold">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
              className="rounded-2xl font-bold bg-destructive text-destructive-foreground"
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
