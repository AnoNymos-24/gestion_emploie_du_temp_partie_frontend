import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Mail, MessageSquare, Search, Plus, Filter } from 'lucide-react';
import { MessageItem, MessageType } from '@/types/messaging';
import MessageList from '@/components/messaging/MessageList';
import MessageView from '@/components/messaging/MessageView';
import MessageComposer from '@/components/messaging/MessageComposer';

// Mock data with messages
const mockMessages: MessageItem[] = [
  {
    id: '1',
    type: 'internal',
    senderId: 'admin-1',
    senderName: 'Admin Principal',
    senderRole: 'admin',
    recipientId: 'teacher-1',
    recipientName: 'Prof. Martin',
    recipientRole: 'teacher',
    sender: 'Admin Principal',
    subject: 'Réunion pédagogique',
    preview: 'Nous organisons une réunion...',
    content: 'Bonjour,\n\nNous organisons une réunion pédagogique le vendredi 31 mai à 14h en salle de conférence. Merci de confirmer votre présence.\n\nCordialement,\nL\'équipe administrative',
    status: 'read',
    priority: 'normal',
    timestamp: '2024-05-30T10:30:00Z',
    createdAt: '2024-05-30T10:30:00Z',
    isRead: true,
    attachments: []
  },
  {
    id: '2',
    type: 'email',
    senderId: 'teacher-1',
    senderName: 'Prof. Martin',
    senderRole: 'teacher',
    senderEmail: 'martin@university.com',
    recipientId: 'student-1',
    recipientName: 'Pierre Dupont',
    recipientRole: 'student',
    recipientEmail: 'pierre.dupont@student.com',
    sender: 'Prof. Martin',
    subject: 'Résultats examen',
    preview: 'Voici vos résultats...',
    content: 'Bonjour Pierre,\n\nVoici vos résultats pour l\'examen de mathématiques du 25 mai. Vous avez obtenu une note de 15/20.\n\nFélicitations pour ce bon résultat!\n\nCordialement,\nProf. Martin',
    status: 'delivered',
    priority: 'normal',
    timestamp: '2024-05-26T09:15:00Z',
    createdAt: '2024-05-26T09:15:00Z',
    readAt: '2024-05-26T09:30:00Z',
    isRead: true,
    attachments: []
  },
  {
    id: '3',
    type: 'internal',
    senderId: 'student-1',
    senderName: 'Pierre Martin',
    senderRole: 'student',
    recipientId: 'admin-1',
    recipientName: 'Admin Principal',
    recipientRole: 'admin',
    sender: 'Pierre Martin',
    subject: 'Demande de certificat',
    preview: 'Bonjour, je souhaiterais obtenir...',
    content: 'Bonjour, je souhaiterais obtenir un certificat de scolarité pour ma demande de bourse.',
    status: 'delivered',
    priority: 'normal',
    timestamp: '2024-05-26T14:20:00Z',
    createdAt: '2024-05-26T14:20:00Z',
    isRead: false,
    attachments: []
  },
  {
    id: '4',
    type: 'email',
    senderId: 'parent-2',
    senderName: 'Sophie Dubois',
    senderRole: 'parent',
    recipientId: 'teacher-1',
    recipientName: 'Prof. Martin',
    recipientRole: 'teacher',
    recipientEmail: 'martin@university.com',
    sender: 'Sophie Dubois',
    subject: 'Absence de mon enfant',
    preview: 'Mon enfant sera absent...',
    content: 'Bonjour,\n\nJe vous informe que mon enfant, Marie Dubois, sera absente demain pour raisons médicales.\n\nMerci de votre compréhension.\n\nCordialement,\nSophie Dubois',
    status: 'sent',
    priority: 'normal',
    timestamp: '2024-05-25T16:45:00Z',
    createdAt: '2024-05-25T16:45:00Z',
    isRead: false,
    attachments: []
  }
];

const MessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<MessageItem[]>(mockMessages);
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageTypeFilter, setMessageTypeFilter] = useState<MessageType | 'all'>('all');

  const handleSendMessage = (messageData: any) => {
    const newMessage: MessageItem = {
      id: Date.now().toString(),
      type: messageData.messageType || 'internal',
      senderId: 'current-user',
      senderName: 'Utilisateur Actuel',
      senderRole: 'admin',
      recipientId: messageData.recipients[0],
      recipientName: 'Destinataire',
      recipientRole: 'student',
      sender: 'Utilisateur Actuel',
      subject: messageData.subject,
      content: messageData.content,
      status: 'sent',
      priority: messageData.priority,
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      isRead: false,
      attachments: messageData.attachments || [],
      preview: messageData.content.slice(0, 50) + '...',
      recipientEmail: messageData.recipientEmail
    };

    setMessages([newMessage, ...messages]);
    setShowComposer(false);

    const typeLabels: Record<MessageType, string> = {
      'internal': 'interne',
      'email': 'par email'
    };

    const messageCount = messageData.recipients.length;
    const typeLabel = typeLabels[messageData.messageType || 'internal'];
    
    // Toast notification would go here
    console.log(`Message ${typeLabel} envoyé à ${messageCount} destinataire(s)`);
  };

  const handleReplyMessage = (replyData: any) => {
    handleSendMessage(replyData);
  };

  const handleMarkAsRead = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId 
        ? { ...msg, status: 'read', isRead: true, readAt: new Date().toISOString() }
        : msg
    ));
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.senderName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.content?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = messageTypeFilter === 'all' || message.type === messageTypeFilter;
    
    return matchesSearch && matchesType;
  });

  const getMessageTypeStats = (type: MessageType) => {
    return messages.filter(msg => msg.type === type).length;
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos messages internes et emails
          </p>
        </div>
        <Button onClick={() => setShowComposer(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Message
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{messages.length}</div>
            <p className="text-xs text-muted-foreground">Messages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Non lus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {messages.filter(msg => !msg.isRead).length}
            </div>
            <p className="text-xs text-muted-foreground">Messages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Internes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{getMessageTypeStats('internal')}</div>
            <p className="text-xs text-muted-foreground">Messages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Emails</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{getMessageTypeStats('email')}</div>
            <p className="text-xs text-muted-foreground">Messages</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher dans les messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={messageTypeFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setMessageTypeFilter('all')}
              >
                Tous
              </Button>
              <Button
                size="sm"
                variant={messageTypeFilter === 'internal' ? 'default' : 'outline'}
                onClick={() => setMessageTypeFilter('internal')}
              >
                <MessageSquare className="h-4 w-4 mr-1" />
                Internes
              </Button>
              <Button
                size="sm"
                variant={messageTypeFilter === 'email' ? 'default' : 'outline'}
                onClick={() => setMessageTypeFilter('email')}
              >
                <Mail className="h-4 w-4 mr-1" />
                Emails
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interface principale */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des messages */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Messages ({filteredMessages.length})</span>
              <Badge variant="outline">
                {filteredMessages.filter(msg => !msg.isRead).length} non lus
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <MessageList
              messages={filteredMessages}
              selectedMessage={selectedMessage}
              onSelectMessage={setSelectedMessage}
              onMarkAsRead={handleMarkAsRead}
            />
          </CardContent>
        </Card>

        {/* Vue du message */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <MessageView
              message={selectedMessage}
              onReply={handleReplyMessage}
            />
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Sélectionnez un message pour le lire</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Compositeur de message */}
      {showComposer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="w-full max-w-4xl mx-4">
            <MessageComposer
              onSend={handleSendMessage}
              onCancel={() => setShowComposer(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;