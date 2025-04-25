
import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, Trash } from 'lucide-react';
import { Timetable } from '@/types';

export const timetableColumns = (
  onEdit?: (entry: Timetable) => void,
  onDelete?: (id: string) => void
) => [
  { header: 'Jour', accessorKey: 'jour' as keyof Timetable },
  { header: 'Début', accessorKey: 'heureDebut' as keyof Timetable },
  { header: 'Fin', accessorKey: 'heureFin' as keyof Timetable },
  { header: 'Matière', accessorKey: 'matiere' as keyof Timetable },
  ...(onEdit || onDelete
    ? [
        {
          header: 'Actions',
          accessorKey: 'id' as keyof Timetable,
          cell: (item: Timetable) => (
            <div className="flex gap-2">
              {onEdit && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(item);
                  }}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Modifier
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                >
                  <Trash className="h-4 w-4 mr-1" />
                  Supprimer
                </Button>
              )}
            </div>
          ),
        },
      ]
    : []),
];
