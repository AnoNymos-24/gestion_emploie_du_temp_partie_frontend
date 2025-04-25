
import React from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Event } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const emailFormSchema = z.object({
  subject: z.string().min(5, { message: 'Le sujet doit contenir au moins 5 caractères' }),
  content: z.string().min(20, { message: 'Le contenu doit contenir au moins 20 caractères' }),
});

interface SendEventEmailFormProps {
  event: Event;
  onClose: () => void;
  onSend: (eventId: string, emailContent: string) => void;
}

const SendEventEmailForm: React.FC<SendEventEmailFormProps> = ({ event, onClose, onSend }) => {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof emailFormSchema>>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      subject: `Invitation: ${event.title}`,
      content: `Bonjour,

Nous sommes heureux de vous inviter à l'événement "${event.title}" qui se tiendra du ${new Date(event.startDate).toLocaleDateString('fr-FR')} au ${new Date(event.endDate).toLocaleDateString('fr-FR')} à ${event.location}.

${event.description}

${event.requiresRegistration ? `Pour vous inscrire, veuillez suivre ce lien: ${event.registrationLink}` : ''}

Cordialement,
L'Administration`,
    },
  });

  const handleSubmit = (values: z.infer<typeof emailFormSchema>) => {
    // Get recipient details based on targetAudience
    let recipients = '';
    switch (event.targetAudience) {
      case 'professors':
        recipients = 'tous les professeurs';
        break;
      case 'everyone':
        recipients = 'tous les utilisateurs';
        break;
      case 'students':
        recipients = `les étudiants de niveau ${event.targetLevel}`;
        break;
    }
    
    // In a real implementation, this would send emails to the relevant users
    toast({
      title: "Aperçu des emails",
      description: `Envoi à ${recipients}. En production, cela enverrait ${values.content.length} caractères à plusieurs destinataires.`,
    });
    
    onSend(event.id, values.content);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            Envoyer les détails de l'événement par email
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="border rounded-md p-4 bg-muted/30">
              <p className="font-medium mb-1">Détails de l'événement</p>
              <p><strong>Titre:</strong> {event.title}</p>
              <p><strong>Dates:</strong> Du {new Date(event.startDate).toLocaleDateString('fr-FR')} au {new Date(event.endDate).toLocaleDateString('fr-FR')}</p>
              <p><strong>Lieu:</strong> {event.location}</p>
              <p><strong>Public:</strong> {
                event.targetAudience === 'professors' ? 'Professeurs' :
                event.targetAudience === 'everyone' ? 'Tout le monde' :
                `Étudiants (Niveau ${event.targetLevel})`
              }</p>
            </div>
            
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sujet de l'email</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contenu de l'email</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={10}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Annuler
              </Button>
              <Button type="submit">
                Envoyer
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default SendEventEmailForm;
