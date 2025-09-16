
import { v4 as uuidv4 } from 'uuid';
import { 
  User, 
  Article, 
  Event, 
  ClasseFiliere, 
  Timetable, 
  Attendance, 
  Payment, 
  Grade, 
  Message, 
  PreEnrollmentApplication,
  LearningResource,
  AcademicProgram,
  EducationLevel,
  CycleType,
  ApplicationStatus
} from '@/types';

// Helper function to generate random dates within a range
const getRandomDate = (start: Date, end: Date): string => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
};

// Generate mock users
export const generateMockUsers = (count: number): User[] => {
  const roles: Array<'admin' | 'teacher' | 'student' | 'parent'> = ['admin', 'teacher', 'student', 'parent'];
  const cycles: Array<CycleType> = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'];
  const filieres = ['Informatique', 'Droit', 'Économie', 'Finance', 'Marketing', 'Communication', 'Langues'];
  const classes = ['1ère Année', '2ème Année', '3ème Année'];
  const subjects = ['Mathématiques', 'Physique', 'Informatique', 'Droit', 'Économie', 'Anglais', 'Français'];
  
  return Array.from({ length: count }).map((_, index) => {
    const id = uuidv4();
    const firstName = `Prénom${index + 1}`;
    const lastName = `Nom${index + 1}`;
    const role = roles[Math.floor(Math.random() * roles.length)];
    const email = `utilisateur${index + 1}@example.com`;
    const isBlocked = Math.random() > 0.9;
    
    const baseUser: User = {
      id,
      name: `${firstName} ${lastName}`,
      email,
      role,
      firstName,
      lastName,
      phone: `+33 ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}`,
      address: `${Math.floor(Math.random() * 100)} Rue de Example, 75000 Paris, France`,
      nationality: 'Française',
      createdAt: getRandomDate(new Date(2022, 0, 1), new Date()),
      isBlocked,
      avatar: Math.random() > 0.3 ? `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg` : undefined,
    };
    
    // Add role-specific fields
    if (role === 'student') {
      const cycleValue = cycles[Math.floor(Math.random() * cycles.length)];
      const educationLevel: EducationLevel = cycleValue === 'Prépas' ? 'Licence' : cycleValue as EducationLevel;
      const filiere = filieres[Math.floor(Math.random() * filieres.length)];
      const classe = `${classes[Math.floor(Math.random() * classes.length)]} ${filiere}`;
      
      return {
        ...baseUser,
        dateOfBirth: getRandomDate(new Date(1990, 0, 1), new Date(2005, 0, 1)),
        desiredLevel: educationLevel,
        cycle: cycleValue,
        filiere,
        classe,
        studentCode: `STU-${Math.floor(Math.random() * 10000)}`,
        documents: {
          diploma: Math.random() > 0.5 ? `diploma_${id}.pdf` : undefined,
          transcripts: Math.random() > 0.5 ? [`transcript_${id}_1.pdf`, `transcript_${id}_2.pdf`] : [],
          identityDocument: Math.random() > 0.5 ? `identity_${id}.pdf` : undefined,
          registrationForm: Math.random() > 0.5 ? `registration_${id}.pdf` : undefined,
        },
      };
    } else if (role === 'parent') {
      return {
        ...baseUser,
        relationshipType: ['Père', 'Mère', 'Tuteur', 'Autre'][Math.floor(Math.random() * 4)] as 'Père' | 'Mère' | 'Tuteur' | 'Autre',
        childrenIds: Array.from({ length: Math.floor(Math.random() * 3) + 1 }).map(() => uuidv4()),
      };
    } else if (role === 'teacher') {
      return {
        ...baseUser,
        taughtSubjects: Array.from({ length: Math.floor(Math.random() * 3) + 1 }).map(() => 
          subjects[Math.floor(Math.random() * subjects.length)]
        ),
        assignedClasses: Array.from({ length: Math.floor(Math.random() * 4) + 1 }).map(() => 
          `${classes[Math.floor(Math.random() * classes.length)]} ${filieres[Math.floor(Math.random() * filieres.length)]}`
        ),
      };
    }
    
    return baseUser;
  });
};

// Mock articles data
const mockArticlesData: Article[] = [
  {
    id: '1',
    title: 'Welcome to TIME University',
    content: 'We are excited to welcome all our new students to TIME University. This academic year promises to be filled with exciting opportunities for learning and growth.',
    author: 'Admin User',
    createdAt: '2024-05-20',
    updatedAt: '2024-05-20',
    image: '/placeholder.svg',
    category: 'information'
  },
  {
    id: '2',
    title: 'New Computer Science Lab Opens',
    content: 'Our state-of-the-art computer science laboratory is now open for student use. The lab features the latest hardware and software for programming and development.',
    author: 'Dr. Tech',
    createdAt: '2024-05-19',
    updatedAt: '2024-05-19',
    image: '/placeholder.svg',
    category: 'actualité'
  },
  {
    id: '3',
    title: 'Sports Day Registration',
    content: 'Register now for our annual sports day! Various competitions and fun activities are planned for all students.',
    author: 'Sports Coordinator',
    createdAt: '2024-05-18',
    updatedAt: '2024-05-18',
    image: '/placeholder.svg',
    category: 'activité extrascolaire'
  },
  {
    id: '4',
    title: 'Programming Club Meeting',
    content: 'Join us for our weekly programming club meeting. We will be discussing latest trends in web development.',
    author: 'Club President',
    createdAt: '2024-05-17',
    updatedAt: '2024-05-17',
    image: '/placeholder.svg',
    category: 'club de développement'
  }
];

// Generate mock events
export const generateMockEvents = (count: number): Event[] => {
  const eventTypes = ['Conference', 'Workshop', 'Seminar', 'Competition', 'Social Event'];
  const locations = ['Amphitheatre A', 'Room B203', 'Campus Courtyard', 'Library', 'Sports Hall'];
  const audiences = ['professors', 'everyone', 'students'] as const;
  const cycles = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'] as const;
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    title: `${eventTypes[Math.floor(Math.random() * eventTypes.length)]} ${index + 1}`,
    description: `This is a description for the event ${index + 1}. It contains all necessary information about the event.`,
    startDate: getRandomDate(new Date(), new Date(new Date().setMonth(new Date().getMonth() + 6))),
    endDate: getRandomDate(new Date(new Date().setMonth(new Date().getMonth() + 6)), new Date(new Date().setMonth(new Date().getMonth() + 7))),
    location: locations[Math.floor(Math.random() * locations.length)],
    image: Math.random() > 0.5 ? `https://picsum.photos/seed/event${index}/800/450` : undefined,
    targetAudience: audiences[Math.floor(Math.random() * audiences.length)],
    targetCycle: Math.random() > 0.5 ? cycles[Math.floor(Math.random() * cycles.length)] : undefined,
    targetClasses: Math.random() > 0.7 ? ['1ère Année Informatique', '2ème Année Droit'] : [],
    targetLevel: Math.random() > 0.5 ? Math.floor(Math.random() * 3) + 1 : undefined,
    requiresRegistration: Math.random() > 0.5,
    registrationLink: Math.random() > 0.7 ? `/register/${uuidv4()}` : undefined,
    registrations: Math.floor(Math.random() * 100),
  }));
};

// Generate mock attendance records
export const generateMockAttendance = (count: number): Attendance[] => {
  const statuses = ['present', 'absent', 'late'] as const;
  const classes = ['1ère Année Informatique', '2ème Année Droit', '3ème Année Économie'];
  const subjects = ['Algorithmique', 'Droit Civil', 'Microéconomie'];
  const teachers = ['Dr. Amari', 'Pr. Khalil', 'Dr. Saidi'];
  const sessions = ['Cours magistral', 'TD', 'TP'];
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    studentId: uuidv4(),
    studentName: `Étudiant ${index + 1}`,
    class: classes[Math.floor(Math.random() * classes.length)],
    date: getRandomDate(new Date(new Date().setMonth(new Date().getMonth() - 3)), new Date()),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    subject: subjects[Math.floor(Math.random() * subjects.length)],
    teacher: teachers[Math.floor(Math.random() * teachers.length)],
    session: sessions[Math.floor(Math.random() * sessions.length)]
  }));
};

// Generate mock payments
export const generateMockPayments = (count: number): Payment[] => {
  const statuses = ['pending', 'completed', 'failed'] as const;
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    studentId: uuidv4(),
    studentName: `Étudiant ${index + 1}`,
    amount: Math.floor(Math.random() * 10000) + 1000,
    date: getRandomDate(new Date(new Date().setMonth(new Date().getMonth() - 6)), new Date()),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    receiptUrl: Math.random() > 0.7 ? `receipt_${index}.pdf` : undefined,
  }));
};

// Generate mock grades
export const generateMockGrades = (count: number): Grade[] => {
  const subjects = ['Mathématiques', 'Physique', 'Informatique', 'Droit', 'Économie', 'Anglais', 'Français'];
  const terms = ['Premier semestre', 'Deuxième semestre', 'Rattrapage'];
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    studentId: uuidv4(),
    studentName: `Étudiant ${index + 1}`,
    subject: subjects[Math.floor(Math.random() * subjects.length)],
    score: Math.floor(Math.random() * 20) + 1,
    maxScore: 20,
    term: terms[Math.floor(Math.random() * terms.length)],
    year: `${new Date().getFullYear() - Math.floor(Math.random() * 2)}/${new Date().getFullYear() - Math.floor(Math.random() * 2) + 1}`,
  }));
};

// Generate mock messages
export const generateMockMessages = (count: number): Message[] => {
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    sender: `expéditeur${index + 1}@example.com`,
    recipient: `destinataire${index + 1}@example.com`,
    subject: `Sujet du message ${index + 1}`,
    content: `Contenu du message ${index + 1}. Ceci est un exemple de message.`,
    read: Math.random() > 0.5,
    createdAt: getRandomDate(new Date(new Date().setMonth(new Date().getMonth() - 1)), new Date()),
  }));
};

// Generate mock learning resources
export const generateMockLearningResources = (count: number): LearningResource[] => {
  const types = ['document', 'video', 'link'] as const;
  const programIds = ['prog1', 'prog2', 'prog3', 'prog4'];
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    title: `Learning Resource ${index + 1}`,
    description: `Description for learning resource ${index + 1}`,
    type: types[Math.floor(Math.random() * types.length)],
    url: `https://example.com/resource${index}`,
    createdAt: getRandomDate(new Date(2023, 0, 1), new Date()),
    programId: programIds[Math.floor(Math.random() * programIds.length)],
  }));
};

// Generate mock academic programs
export const generateMockAcademicPrograms = (count: number): AcademicProgram[] => {
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    name: `Program ${index + 1}`,
    description: `Description for academic program ${index + 1}`,
    duration: `${Math.floor(Math.random() * 3) + 1} years`,
    resources: generateMockLearningResources(Math.floor(Math.random() * 5) + 1),
  }));
};

// Generate mock pre-enrollment applications
export const generateMockPreEnrollmentApplications = (count: number): PreEnrollmentApplication[] => {
  const educationLevels: EducationLevel[] = ['Licence', 'Master', 'Ingénierie', 'Doctorat'];
  const programs = ['Computer Science', 'Business Administration', 'Law', 'Medicine', 'Engineering'];
  const statuses: ApplicationStatus[] = ['pending', 'approved', 'rejected'];
  const paymentMethods = ['credit_card', 'paypal', 'bank_transfer'] as const;
  
  return Array.from({ length: count }).map((_, index) => ({
    id: uuidv4(),
    firstName: `FirstName${index}`,
    lastName: `LastName${index}`,
    dateOfBirth: getRandomDate(new Date(1990, 0, 1), new Date(2005, 0, 1)),
    placeOfBirth: 'Paris, France',
    nationality: 'French',
    email: `student${index}@example.com`,
    phone: `+33 6 ${Math.floor(Math.random() * 10000000)}`,
    address: `${Math.floor(Math.random() * 100)} Rue de Example, 75000 Paris, France`,
    desiredLevel: educationLevels[Math.floor(Math.random() * educationLevels.length)],
    desiredProgram: programs[Math.floor(Math.random() * programs.length)],
    documents: {
      diploma: `diploma_${index}.pdf`,
      transcripts: [`transcript_${index}_1.pdf`, `transcript_${index}_2.pdf`],
      identityDocument: `identity_${index}.pdf`,
      applicationForm: `application_${index}.pdf`,
      paymentProof: Math.random() > 0.3 ? `payment_${index}.pdf` : undefined,
    },
    paymentMethod: Math.random() > 0.3 ? paymentMethods[Math.floor(Math.random() * paymentMethods.length)] : undefined,
    paymentStatus: Math.random() > 0.5 ? 'completed' : 'pending',
    applicationStatus: statuses[Math.floor(Math.random() * statuses.length)],
    submittedAt: getRandomDate(new Date(2023, 0, 1), new Date()),
    reviewedAt: Math.random() > 0.5 ? getRandomDate(new Date(2023, 0, 1), new Date()) : undefined,
    completedStep: Math.floor(Math.random() * 3) + 1 as 1 | 2 | 3,
  }));
};

// Export mock data
export const mockUsers = generateMockUsers(50);
export const mockEvents = generateMockEvents(20);
export const mockAttendance = generateMockAttendance(100);
export const mockPayments = generateMockPayments(50);
export const mockGrades = generateMockGrades(100);
export const mockMessages = generateMockMessages(30);
export const mockArticles = mockArticlesData;
export const mockLearningResources = generateMockLearningResources(30);
export const mockAcademicPrograms = generateMockAcademicPrograms(8);
export const mockPreEnrollmentApplications = generateMockPreEnrollmentApplications(20);
