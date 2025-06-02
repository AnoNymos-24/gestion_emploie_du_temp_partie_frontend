
import React, { useState } from 'react';
import { Plus, Search, Send, Users, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageItem } from '@/types/messaging';
import { useToast } from '@/hooks/use-toast';

const mockMessages: MessageItem[] = [
  {
    id: '1',
    senderId: 'student-1',
    senderName: 'Alice Martin',
    senderRole: 'student',
    recipientId: 'teacher-1',
    recipientName: 'Prof. Martin',
    recipientRole: 'teacher',
    sender: 'Alice Martin',
    subject: 'Question sur le TP',
    preview: 'Bonjour professeur, j\'ai une question concernant...',
    content: 'Bonjour professeur, j\'ai une question concernant le TP de programmation web. Je n\'arrive pas à comprendre la partie sur les hooks React.',
    timestamp: '2024-12-01T10:30:00Z',
    createdAt: '2024-12-01T10:30:00Z',
    isRead: false,
    priority: 'normal',
    type: 'internal',
    status: 'delivered',
    attachments: []
  },
  {
    id: '2',
    senderId: 'teacher-1',
    senderName: 'Prof. Martin',
    senderRole: 'teacher',
    recipientId: 'student-2',
    recipientName: 'Pierre Dupont',
    recipientRole: 'student',
    sender: 'Prof. Martin',
    subject: 'Retard en cours',
    preview: 'Bonjour Pierre, j\'ai remarqué que vous...',
    content: 'Bonjour Pierre, j\'ai remarqué que vous avez été en retard plusieurs fois ce mois. Pouvons-nous en discuter ?',
    timestamp: '2024-11-30T15:45:00Z',
    createdAt: '2024-11-30T15:45:00Z',
    isRead: true,
    readAt: '2024-11-30T16:00:00Z',
    priority: 'normal',
    type: 'internal',
    status: 'read',
    attachments: []
  }
];

const TeacherMessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<MessageItem[]>(mockMessages);
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent'>('inbox');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const { toast } = useToast();

  const [composeForm, setComposeForm] = useState({
    recipientType: 'individual' as 'individual' | 'class',
    recipientId: '',
    classId: '',
    subject: '',
    content: ''
  });

  const students = [
    { id: 'student-1', name: 'Alice Martin', class: 'L3 Informatique' },
    { id: 'student-2', name: 'Pierre Dupont', class: 'L3 Informatique' },
    { id: 'student-3', name: 'Sophie Bernard', class: 'L2 Mathématiques' }
  ];

  const classes = [
    { id: 'l3-info', name: 'L3 Informatique' },
    { id: 'l2-math', name: 'L2 Mathématiques' },
    { id: 'l1-physics', name: 'L1 Physique' }
  ];

  const inboxMessages = messages.filter(m => m.recipientId === 'teacher-1');
  const sentMessages = messages.filter(m => m.senderId === 'teacher-1');
  const unreadCount = inboxMessages.filter(m => !m.isRead).length;

  const filteredMessages = (activeTab === 'inbox' ? inboxMessages : sentMessages).filter(m =>
    m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.sender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!composeForm.subject || !composeForm.content) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    const newMessage: MessageItem = {
      id: `msg-${Date.now()}`,
      senderId: 'teacher-1',
      senderName: 'Prof. Martin',
      senderRole: 'teacher',
      recipientId: composeForm.recipientId || composeForm.classId,
      recipientName: composeForm.recipientType === 'individual' 
        ? students.find(s => s.id === composeForm.recipientId)?.name || ''
        : classes.find(c => c.id === composeForm.classId)?.name || '',
      recipientRole: 'student',
      sender: 'Prof. Martin',
      subject: composeForm.subject,
      preview: composeForm.content.substring(0, 50) + '...',
      content: composeForm.content,
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      isRead: false,
      priority: 'normal',
      type: 'internal',
      status: 'sent',
      attachments: []
    };

    setMessages(prev => [...prev, newMessage]);
    setIsComposeOpen(false);
    setComposeForm({
      recipientType: 'individual',
      recipientId: '',
      classId: '',
      subject: '',
      content: ''
    });

    toast({
      title: "Succès",
      description: "Message envoyé avec succès."
    });
  };

  const handleMarkAsRead = (messageId: string) => {
    setMessages(prev => prev.map(m => 
      m.id === messageId ? { ...m, isRead: true, readAt: new Date().toISOString() } : m
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messagerie</h1>
          <p className="text-gray-600">
            Communiquez avec vos étudiants
          </p>
        </div>
        
        <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau message
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nouveau message</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <Label>Type de destinataire</Label>
                <Select value={composeForm.recipientType} onValueChange={(value: 'individual' | 'class') => {
                  setComposeForm({...composeForm, recipientType: value, recipientId: '', classId: ''});
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Étudiant individuel
                      </div>
                    </SelectItem>
                    <SelectItem value="class">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Toute la classe
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {composeForm.recipientType === 'individual' ? (
                <div>
                  <Label>Étudiant</Label>
                  <Select value={composeForm.recipientId} onValueChange={(value) => setComposeForm({...composeForm, recipientId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un étudiant" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map(student => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name} ({student.class})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ) : (
                <div>
                  <Label>Classe</Label>
                  <Select value={composeForm.classId} onValueChange={(value) => setComposeForm({...composeForm, classId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une classe" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map(cls => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label htmlFor="subject">Sujet</Label>
                <Input
                  id="subject"
                  value={composeForm.subject}
                  onChange={(e) => setComposeForm({...composeForm, subject: e.target.value})}
                  placeholder="Sujet du message"
                />
              </div>
              
              <div>
                <Label htmlFor="content">Message</Label>
                <Textarea
                  id="content"
                  value={composeForm.content}
                  onChange={(e) => setComposeForm({...composeForm, content: e.target.value})}
                  placeholder="Votre message..."
                  rows={5}
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  <Send className="h-4 w-4 mr-2" />
                  Envoyer
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsComposeOpen(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Liste des messages */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Messages</CardTitle>
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-32"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'inbox' | 'sent')}>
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
                
                <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
                  {filteredMessages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => {
                        setSelectedMessage(message);
                        if (!message.isRead && activeTab === 'inbox') {
                          handleMarkAsRead(message.id);
                        }
                      }}
                      className={`p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedMessage?.id === message.id ? 'border-blue-500 bg-blue-50' : ''
                      } ${!message.isRead && activeTab === 'inbox' ? 'border-l-4 border-l-blue-500' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {message.sender.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{message.sender}</p>
                          <p className="text-sm text-gray-600 truncate">{message.subject}</p>
                          <p className="text-xs text-gray-400 truncate">{message.preview}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(message.timestamp).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                        {!message.isRead && activeTab === 'inbox' && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {filteredMessages.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Aucun message trouvé
                    </div>
                  )}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Vue du message */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{selectedMessage.subject}</CardTitle>
                    <CardDescription>
                      De: {selectedMessage.sender} • {new Date(selectedMessage.timestamp).toLocaleString('fr-FR')}
                    </CardDescription>
                  </div>
                  <Badge variant={selectedMessage.isRead ? 'secondary' : 'default'}>
                    {selectedMessage.isRead ? 'Lu' : 'Non lu'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p className="whitespace-pre-wrap">{selectedMessage.content}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Sélectionnez un message pour le lire
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherMessagesPage;
