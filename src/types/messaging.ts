
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'admin' | 'teacher' | 'student' | 'parent';
  recipientId?: string;
  recipientName?: string;
  recipientRole?: 'admin' | 'teacher' | 'student' | 'parent';
  recipientType: 'individual' | 'class' | 'all_students' | 'all_teachers' | 'all_parents';
  classId?: string;
  className?: string;
  subject: string;
  content: string;
  type: 'internal' | 'email';
  status: MessageStatus;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  attachments?: MessageAttachment[];
  sentAt: string;
  readAt?: string;
  deliveredAt?: string;
  isRead: boolean;
  parentMessageId?: string;
  threadId?: string;
}

export type MessageStatus = 'draft' | 'sent' | 'delivered' | 'read' | 'failed';

export interface MessageAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface MessageThread {
  id: string;
  subject: string;
  participants: MessageParticipant[];
  lastMessage: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface MessageParticipant {
  id: string;
  name: string;
  role: 'admin' | 'teacher' | 'student' | 'parent';
  avatar?: string;
}

export interface MessageStats {
  totalSent: number;
  totalReceived: number;
  unreadCount: number;
  todaySent: number;
  todayReceived: number;
}
