
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Plus, Mail, Users, Calendar, MapPin, Check, X, Link } from 'lucide-react';
import EventForm from '@/components/events/EventForm';
import EventRegistrationsList from '@/components/events/EventRegistrationsList';
import SendEventEmailForm from '@/components/events/SendEventEmailForm';
import { Event, ClasseFiliere } from '@/types';
import { mockEvents } from '@/data/mockData';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';

// Mock data pour ClasseFilieres car il n'est pas dans mockData
const mockClasseFilieres: ClasseFiliere[] = [
  {
    idClasseFiliere: 'cf1',
    nom: 'Informatique',
    niveau: 1,
    cycle: 'Licence'
  },
  {
    idClasseFiliere: 'cf2',
    nom: 'Mathématiques',
    niveau: 2,
    cycle: 'Licence'
  },
  {
    idClasseFiliere: 'cf3',
    nom: 'Physique',
    niveau: 3,
    cycle: 'Licence'
  },
  {
    idClasseFiliere: 'cf4',
    nom: 'Intelligence Artificielle',
    niveau: 1,
    cycle: 'Master'
  },
];

const EventsPage: React.FC = () => {
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRegistrationsModalOpen, setIsRegistrationsModalOpen] = useState(false);
  const [isSendEmailModalOpen, setIsSendEmailModalOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [classesFilieres, setClassesFilieres] = useState<ClasseFiliere[]>([]);

  useEffect(() => {
    // Load events and remove expired ones
    const currentDate = new Date();
    const filteredEvents = mockEvents.filter(event => new Date(event.endDate) >= currentDate);
    
    // S'assurer que tous les événements nécessitant une inscription ont un lien valide
    const eventsWithLinks = filteredEvents.map(event => {
      if (event.requiresRegistration && (!event.registrationLink || event.registrationLink === '')) {
        return {
          ...event,
          registrationLink: `/register/${event.id}`
        };
      }
      return event;
    });
    
    setEvents(eventsWithLinks);
    setClassesFilieres(mockClasseFilieres);
  }, []);

  const handleCreateEvent = (event: Omit<Event, 'id'>) => {
    const newId = `event-${Date.now()}`;
    const newEvent: Event = {
      ...event,
      id: newId,
      registrations: 0
    };
    
    // Ajouter un lien d'inscription si l'événement nécessite une inscription
    if (newEvent.requiresRegistration) {
      newEvent.registrationLink = `/register/${newId}`;
    }
    
    setEvents(prev => [...prev, newEvent]);
    setIsCreateModalOpen(false);
    toast({
      title: "Événement créé",
      description: "L'événement a été créé avec succès.",
    });
  };

  const handleEditEvent = (updatedEvent: Event) => {
    // S'assurer que le lien d'inscription est défini si l'événement nécessite une inscription
    if (updatedEvent.requiresRegistration && (!updatedEvent.registrationLink || updatedEvent.registrationLink === '')) {
      updatedEvent.registrationLink = `/register/${updatedEvent.id}`;
    } else if (!updatedEvent.requiresRegistration) {
      updatedEvent.registrationLink = undefined;
    }
    
    setEvents(prev => prev.map(event => 
      event.id === updatedEvent.id ? updatedEvent : event
    ));
    setIsEditModalOpen(false);
    toast({
      title: "Événement mis à jour",
      description: "L'événement a été mis à jour avec succès."
    });
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
    toast({
      title: "Événement supprimé",
      description: "L'événement a été supprimé avec succès."
    });
  };

  const handleSendEmail = (eventId: string, emailContent: string) => {
    // In a real implementation, this would send emails to the relevant users
    toast({
      title: "Emails envoyés",
      description: "Les détails de l'événement ont été envoyés par email."
    });
    setIsSendEmailModalOpen(false);
  };

  const handleCopyRegistrationLink = (link: string) => {
    navigator.clipboard.writeText(window.location.origin + link);
    toast({
      title: "Lien copié",
      description: "Le lien d'inscription a été copié dans le presse-papier."
    });
  };

  const columns = [
    {
      header: "Image",
      accessorKey: "image" as keyof Event,
      cell: (item: Event) => (
        <div className="relative w-16 h-16 rounded overflow-hidden">
          <img 
            src={item.image || "/placeholder.svg"} 
            alt={item.title} 
            className="w-full h-full object-cover"
          />
        </div>
      ),
    },
    {
      header: "Titre",
      accessorKey: "title" as keyof Event,
    },
    {
      header: "Date",
      accessorKey: "startDate" as keyof Event,
      cell: (item: Event) => (
        <div>
          <div>Début: {format(new Date(item.startDate), 'dd/MM/yyyy')}</div>
          <div>Fin: {format(new Date(item.endDate), 'dd/MM/yyyy')}</div>
        </div>
      ),
    },
    {
      header: "Lieu",
      accessorKey: "location" as keyof Event,
    },
    {
      header: "Public",
      accessorKey: "targetAudience" as keyof Event,
      cell: (item: Event) => {
        let audience = "";
        switch (item.targetAudience) {
          case "professors":
            audience = "Professeurs";
            break;
          case "everyone":
            audience = "Tout le monde";
            break;
          case "students":
            audience = `Étudiants (Niveau ${item.targetLevel})`;
            break;
        }
        return <span>{audience}</span>;
      },
    },
    {
      header: "Inscription",
      accessorKey: "requiresRegistration" as keyof Event,
      cell: (item: Event) => (
        <div className="flex items-center">
          {item.requiresRegistration ? (
            <Check className="text-green-500" />
          ) : (
            <X className="text-red-500" />
          )}
        </div>
      ),
    },
    {
      header: "Lien d'inscription",
      accessorKey: "registrationLink" as keyof Event,
      cell: (item: Event) => {
        if (!item.requiresRegistration) {
          return <span className="text-muted-foreground">Non applicable</span>;
        }
        
        // S'assurer qu'un lien est toujours disponible pour les événements nécessitant une inscription
        const registrationLink = item.registrationLink || `/register/${item.id}`;
        
        return (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopyRegistrationLink(registrationLink)}
            >
              <Link className="h-4 w-4 mr-1" />
              Copier le lien
            </Button>
            <a
              href={registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              Ouvrir
            </a>
          </div>
        );
      },
    },
    {
      header: "Inscrits",
      accessorKey: "registrations" as keyof Event,
      cell: (item: Event) => (
        <Button 
          variant="ghost" 
          className="px-2"
          onClick={() => {
            setCurrentEvent(item);
            setIsRegistrationsModalOpen(true);
          }}
          disabled={!item.requiresRegistration}
        >
          <Users className="h-4 w-4 mr-1" />
          {item.registrations}
        </Button>
      ),
    },
    {
      header: "Actions",
      accessorKey: "id" as keyof Event,
      cell: (item: Event) => (
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setCurrentEvent(item);
              setIsEditModalOpen(true);
            }}
          >
            Modifier
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setCurrentEvent(item);
              setIsSendEmailModalOpen(true);
            }}
          >
            <Mail className="h-4 w-4 mr-1" />
            Email
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className="text-destructive hover:bg-destructive/10"
            onClick={() => handleDeleteEvent(item.id)}
          >
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Événements</h1>
          <p className="text-muted-foreground">Créez et gérez les événements de l'université</p>
        </div>
        
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nouvel Événement
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Événements actifs</h3>
            </div>
            <p className="text-3xl font-bold mt-2">{events.length}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Total des inscriptions</h3>
            </div>
            <p className="text-3xl font-bold mt-2">
              {events.reduce((total, event) => total + event.registrations, 0)}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Lieux différents</h3>
            </div>
            <p className="text-3xl font-bold mt-2">
              {new Set(events.map(event => event.location)).size}
            </p>
          </CardContent>
        </Card>
      </div>

      <DataTable 
        data={events}
        columns={columns}
        searchable
      />

      {/* Event Form Modal */}
      {isCreateModalOpen && (
        <EventForm 
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateEvent}
          classesFilieres={classesFilieres}
        />
      )}

      {/* Edit Event Modal */}
      {isEditModalOpen && currentEvent && (
        <EventForm 
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleEditEvent}
          event={currentEvent}
          classesFilieres={classesFilieres}
        />
      )}

      {/* Registrations Modal */}
      {isRegistrationsModalOpen && currentEvent && (
        <EventRegistrationsList
          event={currentEvent}
          onClose={() => setIsRegistrationsModalOpen(false)}
        />
      )}

      {/* Send Email Modal */}
      {isSendEmailModalOpen && currentEvent && (
        <SendEventEmailForm
          event={currentEvent}
          onClose={() => setIsSendEmailModalOpen(false)}
          onSend={handleSendEmail}
        />
      )}
    </div>
  );
};

export default EventsPage;
