
export type MessageType = 'internal' | 'email';
export type MessageStatus = 'draft' | 'sent' | 'delivered' | 'read';
export type RecipientType = 'student' | 'teacher' | 'parent' | 'admin';

export interface InternalMessage {
  id: string;
  type: 'internal';
  senderId: string;
  senderName: string;
  senderRole: string;
  recipientId: string;
  recipientName: string;
  recipientRole: string;
  subject: string;
  content: string;
  status: MessageStatus;
  createdAt: string;
  readAt?: string;
  attachments?: string[];
}

export interface EmailMessage {
  id: string;
  type: 'email';
  senderEmail: string;
  senderName: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  content: string;
  status: MessageStatus;
  createdAt: string;
  readAt?: string;
  attachments?: string[];
}

export type MessageItem = InternalMessage | EmailMessage;

export interface MessageThread {
  id: string;
  subject: string;
  participants: string[];
  lastMessage: MessageItem;
  messageCount: number;
  unreadCount: number;
}

export interface ComposeMessage {
  recipientType: RecipientType;
  recipientIds: string[];
  subject: string;
  content: string;
  sendAsEmail: boolean;
  attachments: File[];
}
