
import React, { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import type { ClasseFiliere } from '@/types';

const formSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  niveau: z.number().min(1).max(8),
  cycle: z.enum(['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'])
});

const cycles = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'] as const;
const niveaux = [1, 2, 3, 4, 5];

export default function ClasseFiliereManagementPage() {
  const { toast } = useToast();
  const [classes, setClasses] = useState<ClasseFiliere[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nom: "",
      niveau: 1,
      cycle: "Licence",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (editingId) {
      setClasses(classes.map(c => 
        c.idClasseFiliere === editingId 
          ? { ...c, ...values }
          : c
      ));
      toast({
        title: "Classe modifiée",
        description: "La classe a été mise à jour avec succès.",
      });
      setEditingId(null);
    } else {
      const newClass: ClasseFiliere = {
        idClasseFiliere: Math.random().toString(36).substr(2, 9),
        nom: values.nom,
        niveau: values.niveau,
        cycle: values.cycle,
        listeEtudiants: []
      };
      setClasses([...classes, newClass]);
      toast({
        title: "Classe créée",
        description: "La nouvelle classe a été créée avec succès.",
      });
    }
    form.reset();
  };

  const handleEdit = (classe: ClasseFiliere) => {
    setEditingId(classe.idClasseFiliere);
    form.reset(classe);
  };

  const handleDelete = (classe: ClasseFiliere) => {
    setClasses(classes.filter(c => c.idClasseFiliere !== classe.idClasseFiliere));
    toast({
      title: "Classe supprimée",
      description: "La classe a été supprimée avec succès.",
    });
  };

  const columns = [
    {
      header: "ID",
      accessorKey: "idClasseFiliere" as keyof ClasseFiliere,
    },
    {
      header: "Nom",
      accessorKey: "nom" as keyof ClasseFiliere,
    },
    {
      header: "Niveau",
      accessorKey: "niveau" as keyof ClasseFiliere,
    },
    {
      header: "Cycle",
      accessorKey: "cycle" as keyof ClasseFiliere,
    },
    {
      header: "Nombre d'étudiants",
      accessorKey: "listeEtudiants" as keyof ClasseFiliere,
      cell: (item: ClasseFiliere) => item.listeEtudiants?.length || 0
    },
    {
      header: "Actions",
      accessorKey: "actions" as keyof ClasseFiliere,
      cell: (item: ClasseFiliere) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(item)}
          >
            Modifier
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(item)}
          >
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Gestion des Classes Filières</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Modifier la Classe" : "Créer une Nouvelle Classe"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="nom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de la classe</FormLabel>
                    <FormControl>
                      <Input placeholder="Entrez le nom de la classe" {...field} />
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
                      onValueChange={(value) => field.onChange(Number(value))}
                      defaultValue={field.value.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez le niveau" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {niveaux.map((niveau) => (
                          <SelectItem key={niveau} value={niveau.toString()}>
                            {niveau}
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
                name="cycle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cycle</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez le cycle" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cycles.map((cycle) => (
                          <SelectItem key={cycle} value={cycle}>
                            {cycle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-2">
                <Button type="submit">
                  {editingId ? "Mettre à jour" : "Créer"}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditingId(null);
                      form.reset();
                    }}
                  >
                    Annuler
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={classes}
            columns={columns}
            searchable
            className="w-full"
          />
        </CardContent>
      </Card>
    </div>
  );
}
