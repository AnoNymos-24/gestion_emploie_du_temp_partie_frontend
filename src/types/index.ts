// Types pour l'application de gestion scolaire
export type Role = 'admin' | 'teacher' | 'student' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  nationality: string;
  identityDocumentNumber?: string;
  isBlocked?: boolean;
  
  // Fields specific to student
  dateOfBirth?: string;
  desiredLevel?: EducationLevel;
  classe?: string;
  cycle?: CycleType;
  filiere?: string;
  studentCode?: string;
  documents?: {
    diploma?: string;
    transcripts?: string[];
    identityDocument?: string;
    registrationForm?: string;
  };
  
  // Fields specific to parent
  relationshipType?: 'Père' | 'Mère' | 'Tuteur' | 'Autre';
  childrenIds?: string[];
  
  // Fields specific to teacher
  taughtSubjects?: string[];
  assignedClasses?: string[];
}

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  image?: string;
  category: string;
}

export interface ArticleCategory {
  id: string;
  name: string;
  isDefault: boolean;
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'document' | 'video' | 'link';
  url: string;
  createdAt: string;
  programId: string;
}

export interface AcademicProgram {
  id: string;
  name: string;
  description: string;
  duration: string;
  resources: LearningResource[];
}

export interface Timetable {
  id: string;
  jour: string;
  heureDebut: string;
  heureFin: string;
  matiere: string;
  niveau: number;
  nomClasse: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  image?: string;
  targetAudience: 'professors' | 'everyone' | 'students';
  targetCycle?: 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat';
  targetClasses?: string[];
  targetLevel?: number;
  requiresRegistration: boolean;
  registrationLink?: string;
  registrations: number;
}

export interface Message {
  id: string;
  sender: string;
  recipient: string;
  subject: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  receiptUrl?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  score: number;
  maxScore: number;
  term: string;
  year: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  subject: string;
  teacher: string;
  session: string;
  isJustified?: boolean;
  justificationReason?: string;
  modifiedBy?: string;
  modifiedAt?: string;
  originalStatus?: 'present' | 'absent' | 'late';
}

export interface AttendanceSession {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  class: string;
  classId: string;
  attendances: Attendance[];
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceAlert {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  attendanceRate: number;
  threshold: number;
  type: 'warning' | 'critical';
  createdAt: string;
  isRead: boolean;
  notificationsSent: string[];
}

export interface AttendanceReport {
  id: string;
  type: 'student' | 'class' | 'exam_eligibility';
  filters: {
    startDate: string;
    endDate: string;
    classId?: string;
    studentId?: string;
    subject?: string;
    teacher?: string;
  };
  data: any;
  generatedAt: string;
  generatedBy: string;
}

export interface NotificationSettings {
  warningThreshold: number;
  criticalThreshold: number;
  examEligibilityThreshold: number;
  recipients: {
    administrators: boolean;
    classResponsible: boolean;
    students: boolean;
  };
}

export interface AttendanceModification {
  id: string;
  attendanceId: string;
  originalStatus: 'present' | 'absent' | 'late';
  newStatus: 'present' | 'absent' | 'late';
  isJustified: boolean;
  reason: string;
  modifiedBy: string;
  modifiedAt: string;
}

export interface SocialMedia {
  platform: string;
  url: string;
  icon: string;
}

export interface SiteContent {
  name: string;
  description: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
  socialMedia: SocialMedia[];
}

export interface SidebarItem {
  title: string;
  icon: React.ElementType;
  path: string;
  submenu?: {
    title: string;
    path: string;
  }[];
}

export interface Filiere {
  id: string;
  nom: string;
  cycle: 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat';
  classes: Classe[];
}

export interface Classe {
  id: string;
  nom: string;
  niveau: number;
  filiereId: string;
  etudiants: Etudiant[];
}

export interface Etudiant {
  id: string;
  nom: string;
  prenom: string;
  matricule: string;
  photo?: string;
}

export interface ClasseFiliere {
  idClasseFiliere: string;
  nom: string;
  niveau: number;
  cycle: 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat';
  listeEtudiants?: string[];
}

export type WeekDay = 'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi' | 'Dimanche';

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type EducationLevel = 'Licence' | 'Master' | 'Ingénierie' | 'Doctorat';
export type CycleType = 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat';
export type PaymentMethod = 'credit_card' | 'paypal' | 'bank_transfer';

// New user creation types
export interface UserCreatePayload {
  email: string;
  username?: string;
  first_name: string;
  last_name: string;
  identityCarteCode: string;
  role: Role;
  avatar?: string;
  phone?: string;
  address?: string;
  nationality?: string;
  password: string;
  student_profile?: {
    date_of_birth: string;
    desired_level: string;
    cycle: string;
    filiere: string;
    classe: string;
    student_code?: string;
  };
  parent_profile?: {
    relationship_type: string;
    children: string[];
  };
  teacher_profile?: {
    taught_subjects: string[];
    assigned_classes: string[];
  };
}

export interface PreEnrollmentApplication {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  placeOfBirth: string;
  nationality: string;
  email: string;
  phone: string;
  address: string;
  desiredLevel: EducationLevel;
  desiredProgram: string;
  documents: {
    diploma: string;
    transcripts: string[];
    identityDocument: string;
    applicationForm: string;
    paymentProof?: string;
  };
  paymentMethod?: PaymentMethod;
  paymentStatus: 'pending' | 'completed';
  applicationStatus: ApplicationStatus;
  submittedAt: string;
  reviewedAt?: string;
  completedStep: 1 | 2 | 3;
}

export interface UserFilterOptions {
  role: Role | 'all';
  searchQuery: string;
}

export interface Subject {
  id: string;
  name: string;
  class: string;
  cycle: CycleType;
  filiere: string;
  semester: 1 | 2;
  createdAt: string;
  updatedAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  subject: string;
  class: string;
  type: 'homework' | 'exam' | 'project' | 'td' | 'tp' | 'makeup';
  className?: string;
  classId?: string;
  createdAt: string;
  teacherId?: string;
  teacherName?: string;
  status?: string;
}

export interface TeacherResource {
  id: string;
  title: string;
  type: 'document' | 'video' | 'link';
  url: string;
  createdAt: string;
  description?: string;
  subject?: string;
  classId?: string;
  className?: string;
  size?: number;
  filename?: string;
  teacherId?: string;
}

export interface TeacherSchedule {
  id: string;
  day: string;
  time: string;
  subject: string;
  class: string;
  startTime?: string;
  endTime?: string;
  className?: string;
  classId?: string;
  room?: string;
  teacherId?: string;
}

// Finance Module Types
export interface Transaction {
  id: string;
  type: 'encaissement' | 'decaissement';
  subtype: string;
  date: string;
  amount: number;
  currency: string;
  accountCode: string;
  studentId?: string;
  studentName?: string;
  reference: string;
  description: string;
  paymentMethod: 'especes' | 'cheque' | 'virement' | 'externe';
  status: 'brouillon' | 'valide' | 'annule';
  receiptNumber?: string;
  attachmentPath?: string;
  createdBy: string;
  validatedAt?: string;
  validatedBy?: string;
}

export interface FeeDefinition {
  id: string;
  code: string;
  libelle: string;
  cycle: CycleType;
  filiere?: string;
  amountLocal: number;
  amountInternational: number;
  currency: string;
  academicYear: string;
}

export interface PaymentPlan {
  id: string;
  studentId: string;
  studentName: string;
  planName: string;
  totalDue: number;
  totalPaid: number;
  percentagePaid: number;
  status: 'En règle' | 'Partiel' | 'Impayé';
  lastPaymentDate?: string;
  nextDueDate?: string;
  tranches: PaymentTranche[];
}

export interface PaymentTranche {
  id: string;
  planId: string;
  tranchePercent: number;
  dueDate: string;
  amountExpected: number;
  amountPaid: number;
  status: 'pending' | 'partial' | 'paid';
}

export interface Reminder {
  id: string;
  targetType: 'student' | 'bulk';
  studentId?: string;
  studentIds?: string[];
  templateId: string;
  subject: string;
  message: string;
  channel: 'email' | 'sms' | 'notification';
  scheduledAt?: string;
  sentAt?: string;
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  createdBy: string;
}

export interface ReminderTemplate {
  id: string;
  name: string;
  subject: string;
  message: string;
  isDefault: boolean;
  placeholders: string[];
}

export interface TransactionType {
  id: string;
  libelle: string;
  accountCode: string;
  defaultDirection: 'encaissement' | 'decaissement';
  isDefault: boolean;
}
