
import React from 'react';
import { Timetable } from '@/types';
import { Button } from '@/components/ui/button';

export const timetableColumns = (
  onEdit: (entry: Timetable) => void,
  onDelete: (id: string) => void
) => [
  { header: 'Jour', accessorKey: 'jour' as keyof Timetable },
  { header: 'Début', accessorKey: 'heureDebut' as keyof Timetable },
  { header: 'Fin', accessorKey: 'heureFin' as keyof Timetable },
  { header: 'Matière', accessorKey: 'matiere' as keyof Timetable },
  { header: 'Niveau', accessorKey: 'niveau' as keyof Timetable },
  { header: 'Classe', accessorKey: 'nomClasse' as keyof Timetable },
  {
    header: 'Actions',
    accessorKey: 'id' as keyof Timetable,
    cell: (item: Timetable) => (
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(item)}
        >
          Modifier
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(item.id)}
        >
          Supprimer
        </Button>
      </div>
    ),
  },
];
