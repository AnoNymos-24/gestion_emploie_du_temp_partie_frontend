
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
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Timetable } from '@/types';

interface TimetableListProps {
  entriesByClass: Record<string, Timetable[]>;
  onEdit: (entry: Timetable) => void;
  onDelete: (id: string) => void;
}

export const TimetableList: React.FC<TimetableListProps> = ({
  entriesByClass,
  onEdit,
  onDelete,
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
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Jour</TableHead>
                      <TableHead>Heure Début</TableHead>
                      <TableHead>Heure Fin</TableHead>
                      <TableHead>Matière</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries
                      .sort((a, b) => sortByDay(a, b) || sortByTime(a, b))
                      .map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell>{entry.jour}</TableCell>
                          <TableCell>{entry.heureDebut}</TableCell>
                          <TableCell>{entry.heureFin}</TableCell>
                          <TableCell>{entry.matiere}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onEdit(entry)}
                              >
                                Modifier
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="destructive"
                                    size="sm"
                                  >
                                    Supprimer
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Êtes-vous sûr?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Cette action ne peut pas être annulée. Voulez-vous vraiment supprimer cet horaire?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => onDelete(entry.id)}>
                                      Supprimer
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};
