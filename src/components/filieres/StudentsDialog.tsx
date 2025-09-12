import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable } from "@/components/ui/data-table";
import type { Classe, Etudiant } from '@/types';

interface StudentsDialogProps {
  classe: Classe | null;
  open: boolean;
  onClose: () => void;
}

export default function StudentsDialog({ classe, open, onClose }: StudentsDialogProps) {
  const columns = [
    {
      header: "Photo",
      accessorKey: "photo" as keyof Etudiant,
      cell: (etudiant: Etudiant) => (
        <Avatar className="h-8 w-8">
          <AvatarImage src={etudiant.photo} alt={`${etudiant.prenom} ${etudiant.nom}`} />
          <AvatarFallback>
            {etudiant.prenom.charAt(0)}{etudiant.nom.charAt(0)}
          </AvatarFallback>
        </Avatar>
      ),
    },
    {
      header: "Prénom",
      accessorKey: "prenom" as keyof Etudiant,
    },
    {
      header: "Nom",
      accessorKey: "nom" as keyof Etudiant,
    },
    {
      header: "Matricule",
      accessorKey: "matricule" as keyof Etudiant,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Étudiants - {classe?.nom}
          </DialogTitle>
        </DialogHeader>
        
        {classe && (
          <div className="mt-4">
            <DataTable
              data={classe.etudiants}
              columns={columns}
              searchable
              className="w-full"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}