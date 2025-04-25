
import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Edit, Trash } from 'lucide-react';
import { Timetable } from '@/types';

interface TimetableListProps {
  entriesByClass: Record<string, Timetable[]>;
  onEdit?: (entry: Timetable) => void;
  onDelete?: (id: string) => void;
}

export const TimetableList: React.FC<TimetableListProps> = ({
  entriesByClass,
  onEdit,
  onDelete
}) => {
  const sortByDay = (a: Timetable, b: Timetable) => {
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    return days.indexOf(a.jour) - days.indexOf(b.jour);
  };

  const sortByTime = (a: Timetable, b: Timetable) => {
    return a.heureDebut.localeCompare(b.heureDebut);
  };

  return (
    <div className="space-y-8">
      {Object.keys(entriesByClass).length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Aucun emploi du temps ne correspond à vos critères de recherche
            </p>
          </CardContent>
        </Card>
      ) : (
        Object.entries(entriesByClass).map(([className, entries]) => (
          <Card key={className} className="overflow-hidden">
            <CardHeader className="bg-muted/50">
              <div className="flex justify-between items-center">
                <CardTitle>Emploi du Temps - {className}</CardTitle>
                <img 
                  src="/placeholder.svg" 
                  alt="Logo Université" 
                  className="h-12 w-auto" 
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-full w-full">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[150px]">Jour</TableHead>
                        <TableHead>Heure Début</TableHead>
                        <TableHead>Heure Fin</TableHead>
                        <TableHead>Matière</TableHead>
                        {(onEdit || onDelete) && <TableHead>Actions</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {entries
                        .sort((a, b) => sortByDay(a, b) || sortByTime(a, b))
                        .map((entry, index, sortedEntries) => {
                          const showDay = index === 0 || 
                            entry.jour !== sortedEntries[index - 1].jour;
                          
                          return (
                            <TableRow key={entry.id}>
                              <TableCell className="whitespace-nowrap">
                                {showDay ? entry.jour : ''}
                              </TableCell>
                              <TableCell>{entry.heureDebut}</TableCell>
                              <TableCell>{entry.heureFin}</TableCell>
                              <TableCell>{entry.matiere}</TableCell>
                              {(onEdit || onDelete) && (
                                <TableCell>
                                  <div className="flex gap-2">
                                    {onEdit && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onEdit(entry);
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
                                          onDelete(entry.id);
                                        }}
                                      >
                                        <Trash className="h-4 w-4 mr-1" />
                                        Supprimer
                                      </Button>
                                    )}
                                  </div>
                                </TableCell>
                              )}
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};
