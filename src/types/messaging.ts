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
}

export interface MessageThread {
  id: string;
  subject: string;
  participants: User[];
  messages: Message[];
  lastMessage: Message;
  unreadCount: number;
}

export type MessageType = 'internal' | 'email' | 'whatsapp' | 'messenger';
export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface MessageItem {
  id: string;
  subject: string;
  sender: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'normal' | 'high';
  type: MessageType;
  senderName?: string;
  senderRole?: string;
  senderEmail?: string;
  recipientName?: string;
  recipientRole?: string;
  recipientEmail?: string;
  recipientId?: string;
  content?: string;
  createdAt?: string;
  attachments?: MessageAttachment[];
  status: MessageStatus;
  senderId?: string;
  readAt?: string;
  preview?: string;
  phoneNumber?: string; // Pour WhatsApp
  messengerUsername?: string; // Pour Messenger
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  class: string;
  subject: string;
}

export interface TeacherResource {
  id: string;
  title: string;
  type: string;
  url: string;
  uploadDate: string;
}

export interface TeacherSchedule {
  id: string;
  day: string;
  time: string;
  subject: string;
  class: string;
  room: string;
}
