
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ClasseFiliere, Timetable } from '@/types';
import { Mail, Send } from 'lucide-react';

const sendFormSchema = z.object({
  niveau: z.string().optional(),
  nomClasse: z.string().optional(),
  message: z.string().min(10, {
    message: "Le message doit contenir au moins 10 caractères",
  }),
});

type SendFormValues = z.infer<typeof sendFormSchema>;

interface TimetableSendFormProps {
  classes: ClasseFiliere[];
  timetableEntries: Timetable[];
}

export const TimetableSendForm: React.FC<TimetableSendFormProps> = ({
  classes,
  timetableEntries,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SendFormValues>({
    resolver: zodResolver(sendFormSchema),
    defaultValues: {
      niveau: undefined,
      nomClasse: undefined,
      message: "L'emploi du temps a été mis à jour. Veuillez trouver le nouvel emploi du temps ci-joint.",
    },
  });

  const onSubmit = async (values: SendFormValues) => {
    setIsLoading(true);
    
    // Filter timetable entries based on form values
    let filteredEntries = [...timetableEntries];
    
    if (values.niveau) {
      filteredEntries = filteredEntries.filter(
        entry => entry.niveau === parseInt(values.niveau as string)
      );
    }
    
    if (values.nomClasse) {
      filteredEntries = filteredEntries.filter(
        entry => entry.nomClasse === values.nomClasse
      );
    }
    
    if (filteredEntries.length === 0) {
      toast.error("Aucun emploi du temps ne correspond à vos critères");
      setIsLoading(false);
      return;
    }
    
    // Simulate generating PDF and sending
    setTimeout(() => {
      setIsLoading(false);
      toast.success("L'emploi du temps a été envoyé avec succès");
    }, 1500);
  };

  const sendViaWhatsApp = () => {
    const formValues = form.getValues();
    
    // Simulate generating PDF and sending via WhatsApp
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("L'emploi du temps a été partagé via WhatsApp avec succès");
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Envoyer les emplois du temps</CardTitle>
        <CardDescription>
          Sélectionnez les critères et envoyez l'emploi du temps aux étudiants
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="niveau"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Niveau (optionnel)</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Tous les niveaux" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">Tous les niveaux</SelectItem>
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
                    <FormLabel>Classe (optionnel)</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Toutes les classes" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">Toutes les classes</SelectItem>
                        {classes.map((classe) => (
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

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Entrez le message qui accompagnera l'emploi du temps"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Button 
                type="submit" 
                className="w-full sm:w-auto"
                disabled={isLoading}
              >
                <Mail className="mr-2 h-4 w-4" />
                Envoyer par Email
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                className="w-full sm:w-auto"
                onClick={sendViaWhatsApp}
                disabled={isLoading}
              >
                <Send className="mr-2 h-4 w-4" />
                Envoyer par WhatsApp
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
