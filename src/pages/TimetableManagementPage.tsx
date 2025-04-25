
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { DataTable } from '@/components/ui/data-table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ClasseFiliere, Timetable, WeekDay } from '@/types';
import { TimetableList } from '@/components/timetable/TimetableList';
import { TimetableSendForm } from '@/components/timetable/TimetableSendForm';
import { timetableColumns } from '@/components/timetable/TimetableColumns';

// Mock data for classes
const mockClasses: ClasseFiliere[] = [
  {
    idClasseFiliere: "1",
    nom: "Informatique",
    niveau: 1,
    cycle: "Licence"
  },
  {
    idClasseFiliere: "2",
    nom: "Mathématiques",
    niveau: 2,
    cycle: "Licence"
  },
  {
    idClasseFiliere: "3",
    nom: "Physique",
    niveau: 3,
    cycle: "Master"
  },
  {
    idClasseFiliere: "4",
    nom: "Chimie",
    niveau: 1,
    cycle: "Prépas"
  }
];

// Mock data for timetable entries
const initialTimetableEntries: Timetable[] = [
  {
    id: "1",
    jour: "Lundi",
    heureDebut: "08:00",
    heureFin: "10:00",
    matiere: "Introduction à l'informatique",
    niveau: 1,
    nomClasse: "Informatique"
  },
  {
    id: "2",
    jour: "Mardi",
    heureDebut: "10:00",
    heureFin: "12:00",
    matiere: "Programmation en Python",
    niveau: 1,
    nomClasse: "Informatique"
  },
  {
    id: "3",
    jour: "Mercredi",
    heureDebut: "14:00",
    heureFin: "16:00",
    matiere: "Algèbre linéaire",
    niveau: 2,
    nomClasse: "Mathématiques"
  }
];

// Form validation schema
const formSchema = z.object({
  jour: z.string({ required_error: "Veuillez sélectionner un jour" }),
  heureDebut: z.string({ required_error: "Veuillez sélectionner une heure de début" }),
  heureFin: z.string({ required_error: "Veuillez sélectionner une heure de fin" }),
  matiere: z.string().min(3, { message: "La matière doit contenir au moins 3 caractères" }),
  niveau: z.number({ required_error: "Veuillez sélectionner un niveau" }),
  nomClasse: z.string({ required_error: "Veuillez sélectionner une classe" }),
});

type FormValues = z.infer<typeof formSchema>;

const weekDays: WeekDay[] = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

const TimetableManagementPage: React.FC = () => {
  const [timetableEntries, setTimetableEntries] = useState<Timetable[]>(initialTimetableEntries);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jour: '',
      heureDebut: '',
      heureFin: '',
      matiere: '',
      niveau: undefined,
      nomClasse: '',
    },
  });

  const onSubmit = (values: FormValues) => {
    if (editingId) {
      // Update existing entry
      setTimetableEntries(prev => 
        prev.map(entry => 
          entry.id === editingId ? { ...values, id: entry.id } : entry
        )
      );
      toast.success("Horaire mis à jour avec succès");
      setEditingId(null);
    } else {
      // Add new entry
      const newEntry: Timetable = {
        ...values,
        id: uuidv4(),
      };
      setTimetableEntries(prev => [...prev, newEntry]);
      toast.success("Nouvel horaire ajouté à l'emploi du temps");
    }
    form.reset();
  };

  const handleEdit = (entry: Timetable) => {
    setEditingId(entry.id);
    form.reset({
      jour: entry.jour,
      heureDebut: entry.heureDebut,
      heureFin: entry.heureFin,
      matiere: entry.matiere,
      niveau: entry.niveau,
      nomClasse: entry.nomClasse,
    });
  };

  const handleDelete = (id: string) => {
    setTimetableEntries(prev => prev.filter(entry => entry.id !== id));
    toast.success("Horaire supprimé avec succès");
    setConfirmDelete(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    form.reset();
  };

  // Filter timetable entries
  const filteredEntries = timetableEntries.filter(entry => {
    const matchesSearch = searchQuery === '' || 
      entry.matiere.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.jour.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.nomClasse.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = selectedClass === null || entry.nomClasse === selectedClass;
    const matchesLevel = selectedLevel === null || entry.niveau === selectedLevel;
    
    return matchesSearch && matchesClass && matchesLevel;
  });

  // Group entries by class
  const entriesByClass = filteredEntries.reduce((acc, entry) => {
    if (!acc[entry.nomClasse]) {
      acc[entry.nomClasse] = [];
    }
    acc[entry.nomClasse].push(entry);
    return acc;
  }, {} as Record<string, Timetable[]>);

  return (
    <div className="container mx-auto py-6 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestion des Emplois du Temps</h1>
          <p className="text-muted-foreground mt-1">
            Créez et gérez les emplois du temps des différentes classes
          </p>
        </div>
      </div>

      <Tabs defaultValue="create" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="create">Créer un Emploi du Temps</TabsTrigger>
          <TabsTrigger value="view">Consulter les Emplois du Temps</TabsTrigger>
          <TabsTrigger value="send">Envoyer les Emplois du Temps</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{editingId ? "Modifier l'horaire" : "Ajouter un nouvel horaire"}</CardTitle>
              <CardDescription>
                {editingId 
                  ? "Mettez à jour les informations de l'horaire sélectionné" 
                  : "Créez un nouvel horaire pour l'emploi du temps"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="jour"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Jour</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un jour" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {weekDays.map((day) => (
                                <SelectItem key={day} value={day}>
                                  {day}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="heureDebut"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Heure de début</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="heureFin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Heure de fin</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="matiere"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Matière</FormLabel>
                          <FormControl>
                            <Input placeholder="Nom de la matière" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="niveau"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Niveau</FormLabel>
                          <Select
                            onValueChange={(value) => field.onChange(parseInt(value))}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un niveau" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {[1, 2, 3, 4, 5].map((level) => (
                                <SelectItem key={level} value={level.toString()}>
                                  Niveau {level}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="nomClasse"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Classe</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionner une classe" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {mockClasses.map((classe) => (
                                <SelectItem key={classe.idClasseFiliere} value={classe.nom}>
                                  {classe.nom}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    {editingId && (
                      <Button variant="outline" type="button" onClick={cancelEdit}>
                        Annuler
                      </Button>
                    )}
                    <Button type="submit">
                      {editingId ? "Mettre à jour" : "Ajouter à l'emploi du temps"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          <DataTable
            data={timetableEntries}
            columns={[
              { header: 'Jour', accessorKey: 'jour' },
              { header: 'Début', accessorKey: 'heureDebut' },
              { header: 'Fin', accessorKey: 'heureFin' },
              { header: 'Matière', accessorKey: 'matiere' },
              { header: 'Niveau', accessorKey: 'niveau' },
              { header: 'Classe', accessorKey: 'nomClasse' },
              {
                header: 'Actions',
                accessorKey: 'id',
                cell: (item: Timetable) => (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(item)}
                    >
                      Modifier
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setConfirmDelete(item.id)}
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
                          <AlertDialogAction onClick={() => handleDelete(item.id)}>
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ),
              },
            ]}
            searchable={true}
          />
        </TabsContent>

        <TabsContent value="view" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Filtrer les emplois du temps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Input
                    placeholder="Rechercher par matière, jour ou classe..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select
                  onValueChange={(value) => setSelectedLevel(value ? parseInt(value) : null)}
                  value={selectedLevel?.toString() || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrer par niveau" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Tous les niveaux</SelectItem>
                    {[1, 2, 3, 4, 5].map((level) => (
                      <SelectItem key={level} value={level.toString()}>
                        Niveau {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  onValueChange={(value) => setSelectedClass(value || null)}
                  value={selectedClass || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrer par classe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Toutes les classes</SelectItem>
                    {mockClasses.map((classe) => (
                      <SelectItem key={classe.idClasseFiliere} value={classe.nom}>
                        {classe.nom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <TimetableList 
            entriesByClass={entriesByClass} 
            onEdit={handleEdit} 
            onDelete={(id) => setConfirmDelete(id)} 
          />
        </TabsContent>

        <TabsContent value="send" className="space-y-4">
          <TimetableSendForm 
            classes={mockClasses} 
            timetableEntries={timetableEntries} 
          />
        </TabsContent>
      </Tabs>

      {/* Confirmation Dialog */}
      <AlertDialog open={!!confirmDelete} onOpenChange={() => setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. Voulez-vous vraiment supprimer cet horaire?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={() => confirmDelete && handleDelete(confirmDelete)}>
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default TimetableManagementPage;
