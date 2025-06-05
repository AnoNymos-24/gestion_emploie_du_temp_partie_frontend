import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Plus, Mail, MessageSquare, Send, Users, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import MessageComposer from '@/components/messaging/MessageComposer';
import MessageList from '@/components/messaging/MessageList';
import MessageView from '@/components/messaging/MessageView';
import { MessageItem, MessageThread, MessageStatus } from '@/types/messaging';
import { mockUsers } from '@/data/mockData';

// Mock data pour la démonstration
const mockMessages: MessageItem[] = [
  {
    id: '1',
    type: 'internal',
    senderId: 'user-1',
    senderName: 'Jean Dupont',
    senderRole: 'teacher',
    recipientId: 'admin-1',
    recipientName: 'Admin Principal',
    recipientRole: 'admin',
    sender: 'Jean Dupont',
    subject: 'Question sur les notes du semestre',
    preview: 'Bonjour, j\'aimerais avoir des précisions...',
    content: 'Bonjour, j\'aimerais avoir des précisions sur la saisie des notes pour le prochain semestre.',
    status: 'delivered',
    priority: 'normal',
    timestamp: '2024-05-26T10:30:00Z',
    createdAt: '2024-05-26T10:30:00Z',
    isRead: false,
    attachments: []
  },
  {
    id: '2',
    type: 'email',
    senderId: 'parent-1',
    senderEmail: 'parent@example.com',
    senderName: 'Marie Martin',
    senderRole: 'parent',
    recipientEmail: 'admin@timeuniversity.com',
    recipientName: 'Admin Principal',
    recipientRole: 'admin',
    sender: 'Marie Martin',
    subject: 'Absence de mon enfant',
    preview: 'Bonjour, mon enfant Pierre Martin...',
    content: 'Bonjour, mon enfant Pierre Martin sera absent demain pour raisons médicales.',
    status: 'read',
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
    senderId: 'admin-1',
    senderName: 'Admin Principal',
    senderRole: 'admin',
    recipientId: 'student-1',
    recipientName: 'Pierre Martin',
    recipientRole: 'student',
    sender: 'Admin Principal',
    subject: 'Convocation bureau du directeur',
    preview: 'Bonjour Pierre, vous êtes convoqué...',
    content: 'Bonjour Pierre, vous êtes convoqué demain à 14h en salle d\'administration.',
    status: 'sent',
    priority: 'high',
    timestamp: '2024-05-26T08:45:00Z',
    createdAt: '2024-05-26T08:45:00Z',
    isRead: false,
    attachments: []
  }
];

const MessagesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent' | 'compose'>('inbox');
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>(mockMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const { toast } = useToast();

  const inboxMessages = messages.filter(msg => 
    (msg.type === 'internal' && msg.recipientId === 'admin-1') ||
    (msg.type === 'email' && msg.recipientEmail === 'admin@timeuniversity.com')
  );

  const sentMessages = messages.filter(msg => 
    (msg.type === 'internal' && msg.senderId === 'admin-1') ||
    (msg.type === 'email' && msg.senderEmail === 'admin@timeuniversity.com')
  );

  const filteredInboxMessages = inboxMessages.filter(msg =>
    msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.senderName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSentMessages = sentMessages.filter(msg =>
    msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (msg.recipientName || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = inboxMessages.filter(msg => msg.status !== 'read').length;

  const handleSendMessage = (messageData: any) => {
    // Simulation d'envoi de message
    const newMessage: MessageItem = {
      id: `msg-${Date.now()}`,
      type: messageData.sendAsEmail ? 'email' : 'internal',
      senderId: 'admin-1',
      senderName: 'Admin Principal',
      senderRole: 'admin',
      recipientId: messageData.recipientIds[0],
      recipientName: messageData.recipientNames?.[0] || 'Destinataire',
      recipientRole: 'student',
      sender: 'Admin Principal',
      subject: messageData.subject,
      preview: messageData.content.substring(0, 50) + '...',
      content: messageData.content,
      status: 'sent',
      priority: 'normal',
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      isRead: false,
      attachments: messageData.attachments?.map((file: File) => ({
        id: `att-${Date.now()}`,
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file)
      })) || []
    };

    setMessages(prev => [...prev, newMessage]);
    setShowComposer(false);
    
    toast({
      title: "Message envoyé",
      description: `Votre message a été envoyé ${messageData.sendAsEmail ? 'par email' : 'en interne'} avec succès.`,
    });
  };

  const handleMarkAsRead = (messageId: string) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, status: 'read' as MessageStatus, readAt: new Date().toISOString(), isRead: true }
          : msg
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">
            Gérez vos messages internes et emails
          </p>
        </div>
        <Button onClick={() => setShowComposer(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nouveau message
        </Button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages non lus</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages internes</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {messages.filter(m => m.type === 'internal').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emails</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {messages.filter(m => m.type === 'email').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Étudiants actifs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockUsers.filter(u => u.role === 'student').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Liste des messages */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Messages</CardTitle>
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-40"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="inbox" className="flex items-center gap-2">
                    Reçus
                    {unreadCount > 0 && (
                      <Badge variant="destructive" className="ml-1">
                        {unreadCount}
                      </Badge>
                    )}
                  </TabsTrigger>
                  <TabsTrigger value="sent">Envoyés</TabsTrigger>
                </TabsList>
                
                <TabsContent value="inbox">
                  <MessageList 
                    messages={filteredInboxMessages}
                    onSelectMessage={setSelectedMessage}
                    selectedMessage={selectedMessage}
                    onMarkAsRead={handleMarkAsRead}
                  />
                </TabsContent>
                
                <TabsContent value="sent">
                  <MessageList 
                    messages={filteredSentMessages}
                    onSelectMessage={setSelectedMessage}
                    selectedMessage={selectedMessage}
                    onMarkAsRead={handleMarkAsRead}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Vue du message sélectionné */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <MessageView 
              message={selectedMessage}
              onReply={(replyData) => handleSendMessage(replyData)}
            />
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Sélectionnez un message pour le lire
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Compositeur de message */}
      {showComposer && (
        <MessageComposer
          onSend={handleSendMessage}
          onCancel={() => setShowComposer(false)}
        />
      )}
    </div>
  );
};

export default MessagesPage;
