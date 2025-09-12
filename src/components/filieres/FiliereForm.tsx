import React from 'react';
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
import type { Filiere } from '@/types';

const formSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  cycle: z.enum(['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'])
});

const cycles = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'] as const;

interface FiliereFormProps {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  editingFiliere?: Filiere | null;
  onCancel?: () => void;
}

export default function FiliereForm({ onSubmit, editingFiliere, onCancel }: FiliereFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nom: editingFiliere?.nom || "",
      cycle: editingFiliere?.cycle || "Licence",
    },
  });

  React.useEffect(() => {
    if (editingFiliere) {
      form.reset({
        nom: editingFiliere.nom,
        cycle: editingFiliere.cycle,
      });
    } else {
      form.reset({
        nom: "",
        cycle: "Licence",
      });
    }
  }, [editingFiliere, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {editingFiliere ? "Modifier la Filière" : "Créer une Nouvelle Filière"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="nom"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom de la filière</FormLabel>
                  <FormControl>
                    <Input placeholder="Entrez le nom de la filière" {...field} />
                  </FormControl>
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
                    value={field.value}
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
                {editingFiliere ? "Mettre à jour" : "Créer"}
              </Button>
              {editingFiliere && onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                >
                  Annuler
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}