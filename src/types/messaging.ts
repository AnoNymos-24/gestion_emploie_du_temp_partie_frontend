
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  avatar?: string;
}

export type RecipientType = 'student' | 'teacher' | 'admin' | 'all';

export interface MessageAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface Message {
  id: string;
  subject: string;
  content: string;
  sender: User;
  recipients: User[];
  recipientType: RecipientType;
  timestamp: string;
  isRead: boolean;
  attachments?: MessageAttachment[];
  priority: 'low' | 'normal' | 'high';
}

export interface ComposeMessage {
  subject: string;
  content: string;
  recipientType: RecipientType;
  recipients: string[];
  priority: 'low' | 'normal' | 'high';
  attachments?: File[];
  sendAsEmail?: boolean;
}

export interface MessageThread {
  id: string;
  subject: string;
  participants: User[];
  messages: Message[];
  lastMessage: Message;
  unreadCount: number;
}
