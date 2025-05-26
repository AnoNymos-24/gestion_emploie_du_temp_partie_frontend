import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Plus, Search, Mail, MessageSquare, Send, Users, Filter, MoreVertical, Reply, Forward, Trash2, Archive, Star, StarOff } from 'lucide-react';
import MessageComposer from '@/components/messaging/MessageComposer';
import MessageView from '@/components/messaging/MessageView';
import { ComposeMessage, InternalMessage, MessageStatus } from '@/types/messaging';
import { mockUsers } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface MessagesPageProps {
}

const MessagesPage: React.FC<MessagesPageProps> = () => {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<InternalMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<InternalMessage | null>(null);
  const [isMessageViewOpen, setIsMessageViewOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Simuler le chargement des messages depuis une source de données
    const initialMessages: InternalMessage[] = [
      {
        id: '1',
        senderId: 'user1',
        senderName: 'Alice Dubois',
        recipientId: 'user2',
        recipientName: 'Bob Martin',
        subject: 'Réunion importante',
        content: 'Bonjour Bob, n\'oubliez pas notre réunion demain à 10h.',
        status: 'unread',
        createdAt: '2024-07-28T09:00:00Z',
        isEmail: false,
      },
      {
        id: '2',
        senderId: 'user3',
        senderName: 'Charlie Dupont',
        recipientId: 'user1',
        recipientName: 'Alice Dubois',
        subject: 'Projet urgent',
        content: 'Alice, peux-tu me fournir les derniers chiffres pour le projet X ?',
        status: 'read',
        createdAt: '2024-07-27T15:30:00Z',
        readAt: '2024-07-27T16:00:00Z',
        isEmail: false,
      },
      {
        id: '3',
        senderId: 'user1',
        senderName: 'Alice Dubois',
        recipientId: 'user4',
        recipientName: 'David Leclerc',
        subject: 'Feedback sur la présentation',
        content: 'David, voici mes commentaires sur ta présentation. Globalement, c\'est excellent !',
        status: 'sent',
        createdAt: '2024-07-26T11:45:00Z',
        isEmail: false,
      },
      {
        id: '4',
        senderId: 'user4',
        senderName: 'David Leclerc',
        recipientId: 'user1',
        recipientName: 'Alice Dubois',
        subject: 'Invitation à la conférence',
        content: 'Alice, je t\'invite à la conférence sur l\'IA qui aura lieu la semaine prochaine.',
        status: 'delivered',
        createdAt: '2024-07-25T17:00:00Z',
        isEmail: false,
      },
    ];
    setMessages(initialMessages);
  }, []);

  const handleComposeOpen = () => {
    setIsComposeOpen(true);
  };

  const handleComposeClose = () => {
    setIsComposeOpen(false);
  };

  const handleSendMessage = (message: ComposeMessage) => {
    // Simuler l'envoi du message
    console.log('Message envoyé:', message);
    toast({
      title: "Message envoyé",
      description: "Votre message a été envoyé avec succès."
    });
    setIsComposeOpen(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredMessages = messages.filter(msg =>
    msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.senderName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewMessage = (message: InternalMessage) => {
    setSelectedMessage(message);
    setIsMessageViewOpen(true);
  };

  const handleCloseMessageView = () => {
    setIsMessageViewOpen(false);
    setSelectedMessage(null);
  };

  const handleReplyMessage = (message: InternalMessage) => {
    // Logique pour répondre au message
    console.log('Répondre au message:', message);
    toast({
      title: "Répondre",
      description: `Vous répondez au message de ${message.senderName}.`
    });
  };

  const handleForwardMessage = (message: InternalMessage) => {
    // Logique pour transférer le message
    console.log('Transférer le message:', message);
    toast({
      title: "Transferer",
      description: `Vous transférez le message de ${message.senderName}.`
    });
  };

  const handleDeleteMessage = (message: InternalMessage) => {
    // Logique pour supprimer le message
    console.log('Supprimer le message:', message);
    setMessages(messages.filter(msg => msg.id !== message.id));
    toast({
      title: "Supprimer",
      description: `Vous avez supprimé le message de ${message.senderName}.`
    });
    setIsMessageViewOpen(false);
    setSelectedMessage(null);
  };

  const handleArchiveMessage = (message: InternalMessage) => {
    // Logique pour archiver le message
    console.log('Archiver le message:', message);
    toast({
      title: "Archiver",
      description: `Vous avez archiver le message de ${message.senderName}.`
    });
  };

  const handleToggleFavorite = (message: InternalMessage) => {
    // Logique pour marquer/démarquer comme favori
    console.log('Marquer/démarquer comme favori:', message);
    toast({
      title: "Favoris",
      description: `Vous avez marquer/démarquer comme favoris le message de ${message.senderName}.`
    });
  };

  return (
    <div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Messages</CardTitle>
            <div className="space-x-2">
              <Button onClick={handleComposeOpen}>
                <Plus className="h-4 w-4 mr-2" />
                Nouveau
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtrer
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Non lus</DropdownMenuItem>
                  <DropdownMenuItem>Importants</DropdownMenuItem>
                  <DropdownMenuItem>Archivés</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <CardDescription>Consultez et gérez vos messages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              type="search"
              placeholder="Rechercher un message..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <Tabs defaultValue="inbox" className="space-y-4">
            <TabsList>
              <TabsTrigger value="inbox" className="relative">
                Boîte de réception
                <Badge className="absolute -top-1 -right-1 rounded-full px-2 py-0.5 text-xs">
                  {messages.filter(msg => msg.status === 'unread').length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="sent">Envoyés</TabsTrigger>
              <TabsTrigger value="archived">Archivés</TabsTrigger>
            </TabsList>
            <TabsContent value="inbox">
              {filteredMessages.map(message => (
                <div
                  key={message.id}
                  className="border rounded-md p-4 mb-2 cursor-pointer hover:bg-gray-50"
                  onClick={() => handleViewMessage(message)}
                >
                  <div className="flex justify-between items-center">
                    <div className="font-semibold">{message.subject}</div>
                    <div className="text-sm text-gray-500">{message.createdAt}</div>
                  </div>
                  <div className="text-gray-600">{message.senderName}</div>
                  {message.status === 'unread' && (
                    <Badge variant="secondary">Non lu</Badge>
                  )}
                </div>
              ))}
            </TabsContent>
            <TabsContent value="sent">
              {/* Contenu des messages envoyés */}
              <p>Aucun message envoyé.</p>
            </TabsContent>
            <TabsContent value="archived">
              {/* Contenu des messages archivés */}
              <p>Aucun message archivé.</p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Message Composer Dialog */}
      <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouveau Message</DialogTitle>
          </DialogHeader>
          <MessageComposer onSend={handleSendMessage} onCancel={handleComposeClose} />
        </DialogContent>
      </Dialog>

      {/* Message View Dialog */}
      <Dialog open={isMessageViewOpen} onOpenChange={setIsMessageViewOpen}>
        <DialogContent>
          {selectedMessage && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMessage.subject}</DialogTitle>
              </DialogHeader>
              <MessageView message={selectedMessage} />
              <div className="flex justify-end space-x-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4 mr-2" />
                      Plus
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleReplyMessage(selectedMessage)}>
                      <Reply className="h-4 w-4 mr-2" />
                      Répondre
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleForwardMessage(selectedMessage)}>
                      <Forward className="h-4 w-4 mr-2" />
                      Transférer
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleArchiveMessage(selectedMessage)}>
                      <Archive className="h-4 w-4 mr-2" />
                      Archiver
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleToggleFavorite(selectedMessage)}>
                      {/* Utiliser Star et StarOff pour l'état favori */}
                      {true ? (
                        <>
                          <StarOff className="h-4 w-4 mr-2" />
                          Retirer des favoris
                        </>
                      ) : (
                        <>
                          <Star className="h-4 w-4 mr-2" />
                          Ajouter aux favoris
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeleteMessage(selectedMessage)}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="secondary" size="sm" onClick={handleCloseMessageView}>
                  Fermer
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MessagesPage;
