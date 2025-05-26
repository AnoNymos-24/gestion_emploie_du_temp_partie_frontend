
export type RecipientType = 'student' | 'teacher' | 'parent' | 'admin';

export type MessageStatus = 'sent' | 'delivered' | 'read' | 'unread';

export interface ComposeMessage {
  recipientType: RecipientType;
  recipientIds: string[];
  subject: string;
  content: string;
  sendAsEmail: boolean;
  attachments: File[];
}

export interface MessageFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface InternalMessage {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  subject: string;
  content: string;
  status: MessageStatus;
  createdAt: string;
  readAt?: string;
  files?: MessageFile[];
  isEmail: boolean;
}
