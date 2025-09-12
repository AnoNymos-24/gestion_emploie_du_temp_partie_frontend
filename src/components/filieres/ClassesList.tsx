import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Users, Edit } from "lucide-react";
import type { Classe, Filiere } from '@/types';

interface ClassesListProps {
  filiere: Filiere | null;
  onEditClasse: (classe: Classe) => void;
  onViewStudents: (classe: Classe) => void;
}

export default function ClassesList({ filiere, onEditClasse, onViewStudents }: ClassesListProps) {
  if (!filiere) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Sélectionnez une filière pour voir ses classes
          </p>
        </CardContent>
      </Card>
    );
  }

  const columns = [
    {
      header: "Nom de la classe",
      accessorKey: "nom" as keyof Classe,
    },
    {
      header: "Nombre d'étudiants",
      accessorKey: "etudiants" as keyof Classe,
      cell: (classe: Classe) => classe.etudiants?.length || 0,
    },
    {
      header: "Actions",
      accessorKey: "id" as keyof Classe,
      cell: (classe: Classe) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEditClasse(classe)}
          >
            <Edit className="h-4 w-4 mr-1" />
            Modifier
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewStudents(classe)}
          >
            <Users className="h-4 w-4 mr-1" />
            Voir étudiants
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Classes - {filiere.nom} ({filiere.cycle})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable
          data={filiere.classes}
          columns={columns}
          searchable
          className="w-full"
        />
      </CardContent>
    </Card>
  );
}