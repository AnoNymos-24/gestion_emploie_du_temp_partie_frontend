import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ComposeMessage, MessageType, RecipientType } from '@/types/messaging';
import { mockUsers } from '@/data/mockData';
import { X, Upload, Mail, MessageSquare, Send } from 'lucide-react';

interface MessageComposerProps {
  onSend: (message: ComposeMessage & { messageType?: MessageType }) => void;
  onCancel?: () => void;
}

const MessageComposer: React.FC<MessageComposerProps> = ({ onSend, onCancel }) => {
  const [recipientType, setRecipientType] = useState<RecipientType>('all');
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [messageType, setMessageType] = useState<MessageType>('internal');

  const handleSubmit = () => {
    if (selectedRecipients.length === 0 || !subject.trim() || !content.trim()) {
      return;
    }

    const messageData: ComposeMessage & { messageType?: MessageType } = {
      recipientType,
      recipients: selectedRecipients,
      subject: subject.trim(),
      content: content.trim(),
      priority: 'normal',
      attachments,
      messageType
    };
    
    onSend(messageData);
  };

  const getRecipientName = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    return user ? user.name : userId;
  };

  const getMessageTypeIcon = (type: MessageType) => {
    switch (type) {
      case 'email': return <Mail className="h-4 w-4" />;
      case 'internal': return <MessageSquare className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const availableRecipients = mockUsers.filter(user => {
    if (recipientType === 'all') return true;
    return user.role === recipientType;
  });

  const addRecipient = (userId: string) => {
    if (!selectedRecipients.includes(userId)) {
      setSelectedRecipients([...selectedRecipients, userId]);
    }
  };

  const removeRecipient = (userId: string) => {
    setSelectedRecipients(selectedRecipients.filter(id => id !== userId));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      setAttachments([...attachments, ...newFiles]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {getMessageTypeIcon(messageType)}
            Nouveau Message
          </CardTitle>
          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        <div className="text-sm text-muted-foreground">
          Envoyez un message interne ou email
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Type de message</Label>
            <Select value={messageType} onValueChange={(value) => setMessageType(value as MessageType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="internal">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>Message interne</span>
                  </div>
                </SelectItem>
                <SelectItem value="email">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Type de destinataire</Label>
            <Select value={recipientType} onValueChange={(value) => setRecipientType(value as RecipientType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="student">Étudiants</SelectItem>
                <SelectItem value="teacher">Professeurs</SelectItem>
                <SelectItem value="admin">Administrateurs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Destinataires</Label>
          <Select onValueChange={addRecipient}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner des destinataires..." />
            </SelectTrigger>
            <SelectContent>
              {availableRecipients.map((user) => (
                <SelectItem 
                  key={user.id} 
                  value={user.id}
                  disabled={selectedRecipients.includes(user.id)}
                >
                  {user.name} ({user.role})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedRecipients.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedRecipients.map((userId) => (
                <Badge key={userId} variant="secondary" className="flex items-center gap-1">
                  {getRecipientName(userId)}
                  <button
                    onClick={() => removeRecipient(userId)}
                    className="hover:bg-destructive hover:text-destructive-foreground rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Objet</Label>
          <Input
            id="subject"
            placeholder="Objet du message..."
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Message</Label>
          <Textarea
            id="content"
            placeholder="Votre message..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
          />
        </div>

        {/* Pièces jointes */}
        {(messageType === 'internal' || messageType === 'email') && (
          <div className="space-y-2">
            <Label>Pièces jointes</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Upload className="h-8 w-8" />
                  <p className="text-sm">Cliquez pour ajouter des fichiers</p>
                </div>
              </label>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAttachment(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2 pt-4">
          {onCancel && (
            <Button variant="outline" onClick={onCancel}>
              Annuler
            </Button>
          )}
          <Button 
            onClick={handleSubmit}
            className="flex items-center gap-2"
            disabled={
              selectedRecipients.length === 0 || 
              !subject.trim() || 
              !content.trim()
            }
          >
            <Send className="h-4 w-4" />
            Envoyer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MessageComposer;