
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'admin' | 'teacher' | 'student' | 'parent';
  senderEmail?: string;
  recipientId?: string;
  recipientName?: string;
  recipientRole?: 'admin' | 'teacher' | 'student' | 'parent';
  recipientEmail?: string;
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
  createdAt: string;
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

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'admin' | 'teacher' | 'student' | 'parent';
  senderEmail?: string;
  recipientId?: string;
  recipientName?: string;
  recipientRole?: 'admin' | 'teacher' | 'student' | 'parent';
  recipientEmail?: string;
  sender: string;
  subject: string;
  preview: string;
  content: string;
  timestamp: string;
  createdAt: string;
  isRead: boolean;
  readAt?: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  type: 'internal' | 'email';
  status: MessageStatus;
  attachments?: MessageAttachment[];
}

export type RecipientType = 'individual' | 'class' | 'all_students' | 'all_teachers' | 'all_parents';

export interface ComposeMessage {
  recipientType: RecipientType;
  recipientId?: string;
  recipientIds?: string[];
  classId?: string;
  subject: string;
  content: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  type: 'internal' | 'email';
  attachments?: File[];
}

export interface Assignment {
  id: string;
  type: 'homework' | 'td' | 'tp' | 'makeup';
  title: string;
  description: string;
  subject: string;
  classId: string;
  className: string;
  dueDate: string;
  createdAt: string;
  teacherId: string;
  teacherName: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface TeacherResource {
  id: string;
  title: string;
  description: string;
  type: 'document' | 'link' | 'video';
  url: string;
  filename?: string;
  size?: number;
  subject: string;
  classId: string;
  className: string;
  teacherId: string;
  createdAt: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  className: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
  teacherId: string;
  subject: string;
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  className: string;
  subject: string;
  assignmentTitle: string;
  grade: number;
  maxGrade: number;
  date: string;
  teacherId: string;
  remarks?: string;
}

export interface TeacherSchedule {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  classId: string;
  className: string;
  room: string;
  teacherId: string;
}

export interface TeacherSubject {
  id: string;
  name: string;
  code: string;
  description: string;
  classIds: string[];
  teacherId: string;
  curriculum?: string;
  objectives?: string[];
  resources?: string[];
}

export interface TeacherStats {
  totalHours: number;
  hoursThisWeek: number;
  hoursThisMonth: number;
  absenceHours: number;
  classesAssigned: number;
  studentsTotal: number;
}
