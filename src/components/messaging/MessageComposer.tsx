
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Users, Mail, Paperclip, Send, User } from 'lucide-react';
import { mockUsers } from '@/data/mockData';
import { RecipientType, ComposeMessage } from '@/types/messaging';

interface MessageComposerProps {
  onSend: (message: ComposeMessage) => void;
  onCancel: () => void;
}

const MessageComposer: React.FC<MessageComposerProps> = ({ onSend, onCancel }) => {
  const [recipientType, setRecipientType] = useState<RecipientType>('student');
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [sendAsEmail, setSendAsEmail] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);

  const availableUsers = mockUsers.filter(user => user.role === recipientType);
  
  const handleAddRecipient = (userId: string) => {
    if (!selectedRecipients.includes(userId)) {
      setSelectedRecipients([...selectedRecipients, userId]);
    }
  };

  const handleRemoveRecipient = (userId: string) => {
    setSelectedRecipients(selectedRecipients.filter(id => id !== userId));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachments([...attachments, ...files]);
  };

  const handleRemoveFile = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSend = () => {
    if (selectedRecipients.length === 0 || !subject.trim() || !content.trim()) {
      return;
    }

    const messageData: ComposeMessage = {
      recipientType,
      recipientIds: selectedRecipients,
      subject: subject.trim(),
      content: content.trim(),
      sendAsEmail,
      attachments
    };

    onSend(messageData);
  };

  const getRecipientName = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    return user ? user.name : userId;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Nouveau message
              </CardTitle>
              <CardDescription>
                Envoyez un message interne ou par email
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Type de destinataire */}
          <div className="space-y-2">
            <Label>Type de destinataire</Label>
            <Select value={recipientType} onValueChange={(value: RecipientType) => {
              setRecipientType(value);
              setSelectedRecipients([]);
            }}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Étudiants
                  </div>
                </SelectItem>
                <SelectItem value="teacher">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Enseignants
                  </div>
                </SelectItem>
                <SelectItem value="parent">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Parents
                  </div>
                </SelectItem>
                <SelectItem value="admin">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Administrateurs
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sélection des destinataires */}
          <div className="space-y-2">
            <Label>Destinataires</Label>
            <Select onValueChange={handleAddRecipient}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un destinataire" />
              </SelectTrigger>
              <SelectContent>
                {availableUsers.map(user => (
                  <SelectItem 
                    key={user.id} 
                    value={user.id}
                    disabled={selectedRecipients.includes(user.id)}
                  >
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{user.name}</span>
                      <span className="text-sm text-muted-foreground">({user.email})</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Destinataires sélectionnés */}
            {selectedRecipients.length > 0 && (
              <div className="flex flex-wrap gap-2 p-2 border rounded">
                {selectedRecipients.map(userId => (
                  <Badge key={userId} variant="secondary" className="flex items-center gap-1">
                    {getRecipientName(userId)}
                    <button
                      onClick={() => handleRemoveRecipient(userId)}
                      className="ml-1 hover:bg-destructive hover:text-destructive-foreground rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Sujet */}
          <div className="space-y-2">
            <Label htmlFor="subject">Sujet</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Entrez le sujet du message"
            />
          </div>

          {/* Contenu */}
          <div className="space-y-2">
            <Label htmlFor="content">Message</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Rédigez votre message..."
              rows={6}
            />
          </div>

          {/* Pièces jointes */}
          <div className="space-y-2">
            <Label>Pièces jointes</Label>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <label className="cursor-pointer flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  Ajouter un fichier
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </Button>
            </div>
            
            {attachments.length > 0 && (
              <div className="space-y-1">
                {attachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveFile(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Options d'envoi */}
          <div className="flex items-center space-x-2 p-3 border rounded">
            <Switch
              id="send-email"
              checked={sendAsEmail}
              onCheckedChange={setSendAsEmail}
            />
            <Label htmlFor="send-email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Envoyer aussi par email
            </Label>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onCancel}>
              Annuler
            </Button>
            <Button 
              onClick={handleSend}
              disabled={selectedRecipients.length === 0 || !subject.trim() || !content.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              Envoyer
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MessageComposer;
