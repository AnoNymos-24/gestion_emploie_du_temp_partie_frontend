
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { MessageItem } from '@/types/messaging';
import { Reply, Forward, Archive, Trash2, Mail, MessageSquare, Paperclip, Download, MessageCircle, Phone } from 'lucide-react';
import MessageComposer from './MessageComposer';

interface MessageViewProps {
  message: MessageItem;
  onReply: (replyData: any) => void;
}

const MessageView: React.FC<MessageViewProps> = ({ message, onReply }) => {
  const [showReplyComposer, setShowReplyComposer] = useState(false);

  const getSenderName = () => {
    return message.senderName || message.sender;
  };

  const getRecipientName = () => {
    return message.recipientName || 'Destinataire';
  };

  const getSenderInfo = () => {
    switch (message.type) {
      case 'whatsapp':
        return `${getSenderName()} (${message.phoneNumber})`;
      case 'messenger':
        return `${getSenderName()} (@${message.messengerUsername})`;
      case 'email':
        return `${getSenderName()} <${message.senderEmail}>`;
      default:
        return `${getSenderName()} (${message.senderRole})`;
    }
  };

  const getRecipientInfo = () => {
    switch (message.type) {
      case 'email':
        return `${getRecipientName()} <${message.recipientEmail}>`;
      default:
        return `${getRecipientName()} (${message.recipientRole})`;
    }
  };

  const getMessageTypeIcon = () => {
    switch (message.type) {
      case 'email':
        return <Mail className="h-4 w-4 text-blue-500" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4 text-green-500" />;
      case 'messenger':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-gray-500" />;
    }
  };

  const getMessageTypeLabel = () => {
    switch (message.type) {
      case 'email': return 'Email';
      case 'whatsapp': return 'WhatsApp';
      case 'messenger': return 'Messenger';
      default: return 'Message interne';
    }
  };

  const handleReply = (replyData: any) => {
    const enhancedReplyData = {
      ...replyData,
      subject: message.subject.startsWith('Re: ') ? message.subject : `Re: ${message.subject}`,
      originalMessage: message,
      messageType: message.type,
      phoneNumber: message.phoneNumber,
      messengerUsername: message.messengerUsername
    };
    onReply(enhancedReplyData);
    setShowReplyComposer(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback>
                  {getSenderName().split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <CardTitle className="text-xl mb-2">{message.subject}</CardTitle>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    {getMessageTypeIcon()}
                    <Badge variant="outline" className="text-xs">
                      {getMessageTypeLabel()}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="font-medium">De:</span>
                    <span>{getSenderInfo()}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="font-medium">À:</span>
                    <span>{getRecipientInfo()}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Date:</span>
                    <span>
                      {format(new Date(message.createdAt || message.timestamp), 'PPpp', { locale: fr })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge 
                variant={message.status === 'read' ? 'outline' : 'default'}
                className="flex items-center gap-1"
              >
                {getMessageTypeIcon()}
                {message.status === 'sent' ? 'Envoyé' : 
                 message.status === 'delivered' ? 'Livré' : 
                 message.status === 'read' ? 'Lu' : 
                 'Brouillon'}
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Pièces jointes */}
          {message.attachments && message.attachments.length > 0 && (
            <>
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  Pièces jointes ({message.attachments.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {message.attachments.map((attachment, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 border rounded bg-muted/50"
                    >
                      <Paperclip className="h-4 w-4" />
                      <span className="text-sm">{attachment.name}</span>
                      <Button variant="ghost" size="sm">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              <Separator className="mb-4" />
            </>
          )}
          
          {/* Contenu du message */}
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-wrap text-foreground leading-relaxed">
              {message.content}
            </div>
          </div>
          
          <Separator className="my-6" />
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowReplyComposer(true)}
              className="flex items-center gap-2"
            >
              <Reply className="h-4 w-4" />
              Répondre
            </Button>
            
            <Button variant="outline" className="flex items-center gap-2">
              <Forward className="h-4 w-4" />
              Transférer
            </Button>
            
            {/* Actions spécifiques selon le type de message */}
            {message.type === 'whatsapp' && (
              <Button variant="outline" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Appeler
              </Button>
            )}
            
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Archive className="h-4 w-4" />
              </Button>
              
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compositeur de réponse */}
      {showReplyComposer && (
        <MessageComposer
          onSend={handleReply}
          onCancel={() => setShowReplyComposer(false)}
        />
      )}
    </>
  );
};

export default MessageView;
