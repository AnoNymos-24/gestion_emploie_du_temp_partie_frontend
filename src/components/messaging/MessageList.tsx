
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { MessageItem } from '@/types/messaging';
import { Mail, MessageSquare, Paperclip, MessageCircle, Phone } from 'lucide-react';

interface MessageListProps {
  messages: MessageItem[];
  selectedMessage: MessageItem | null;
  onSelectMessage: (message: MessageItem) => void;
  onMarkAsRead: (messageId: string) => void;
}

const MessageList: React.FC<MessageListProps> = ({
  messages,
  selectedMessage,
  onSelectMessage,
  onMarkAsRead
}) => {
  const handleMessageClick = (message: MessageItem) => {
    onSelectMessage(message);
    if (message.status !== 'read') {
      onMarkAsRead(message.id);
    }
  };

  const getSenderName = (message: MessageItem) => {
    return message.senderName || message.sender;
  };

  const getMessageIcon = (message: MessageItem) => {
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

  const getContactInfo = (message: MessageItem) => {
    switch (message.type) {
      case 'whatsapp':
        return message.phoneNumber;
      case 'messenger':
        return message.messengerUsername;
      case 'email':
        return message.senderEmail;
      default:
        return message.senderRole;
    }
  };

  if (messages.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>Aucun message</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {messages.map((message) => (
        <Button
          key={message.id}
          variant={selectedMessage?.id === message.id ? "secondary" : "ghost"}
          className="w-full p-3 h-auto justify-start text-left"
          onClick={() => handleMessageClick(message)}
        >
          <div className="flex items-start gap-3 w-full">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="text-xs">
                {getSenderName(message).split(' ').map(n => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {getMessageIcon(message)}
                <span className={`text-sm truncate ${message.status === 'read' ? 'font-normal' : 'font-semibold'}`}>
                  {getSenderName(message)}
                </span>
                {message.status !== 'read' && (
                  <Badge variant="destructive" className="h-1.5 w-1.5 p-0 rounded-full" />
                )}
              </div>
              
              <div className={`text-sm mb-1 truncate ${message.status === 'read' ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                {message.subject}
              </div>
              
              <div className="text-xs text-muted-foreground truncate mb-1">
                {message.preview || message.content}
              </div>
              
              {/* Informations de contact spécifiques au type */}
              {getContactInfo(message) && (
                <div className="text-xs text-muted-foreground truncate mb-1">
                  {getContactInfo(message)}
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(message.createdAt || message.timestamp), { 
                    addSuffix: true, 
                    locale: fr 
                  })}
                </span>
                
                <div className="flex items-center gap-1">
                  {message.attachments && message.attachments.length > 0 && (
                    <Paperclip className="h-3 w-3 text-muted-foreground" />
                  )}
                  <Badge 
                    variant={message.status === 'read' ? 'outline' : 'default'} 
                    className="text-xs"
                  >
                    {message.status === 'sent' ? 'Envoyé' : 
                     message.status === 'delivered' ? 'Livré' : 
                     message.status === 'read' ? 'Lu' : 
                     'Brouillon'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Button>
      ))}
    </div>
  );
};

export default MessageList;
