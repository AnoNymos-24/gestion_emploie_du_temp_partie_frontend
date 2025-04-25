
import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, Trash } from 'lucide-react';
import { Timetable } from '@/types';

interface TableColumn {
  header: string;
  accessorKey: keyof Timetable;
  cell?: (item: Timetable) => React.ReactNode;
}

export const timetableColumns = (
  onEdit?: (entry: Timetable) => void,
  onDelete?: (id: string) => void
): TableColumn[] => {
  const baseColumns: TableColumn[] = [
    { header: 'Jour', accessorKey: 'jour' },
    { header: 'Début', accessorKey: 'heureDebut' },
    { header: 'Fin', accessorKey: 'heureFin' },
    { header: 'Matière', accessorKey: 'matiere' }
  ];
  
  if (!onEdit && !onDelete) {
    return baseColumns;
  }
  
  return [
    ...baseColumns,
    {
      header: 'Actions',
      accessorKey: 'id',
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
    }
  ];
};
