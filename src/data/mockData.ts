import {
  Article,
  LearningResource,
  AcademicProgram,
  Timetable,
  Event,
  User,
  Role,
  ClasseFiliere,
  PreEnrollmentApplication,
  EducationLevel,
  CycleType,
  Attendance,
  Payment,
  Grade,
  Message,
} from '@/types';

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'The Future of Education',
    content: 'An insightful article about the evolving landscape of education in the 21st century.',
    author: 'Dr. Smith',
    createdAt: '2023-01-15',
    updatedAt: '2023-01-20',
    image: 'https://via.placeholder.com/800x400',
  },
  {
    id: '2',
    title: 'How Technology is Changing Learning',
    content: 'A detailed analysis of the impact of technology on modern learning methodologies.',
    author: 'Prof. Johnson',
    createdAt: '2023-02-10',
    updatedAt: '2023-02-15',
    image: 'https://via.placeholder.com/800x400',
  },
  {
    id: '3',
    title: 'The Importance of Soft Skills',
    content: 'Exploring why soft skills are becoming increasingly crucial in the professional world.',
    author: 'Ms. Williams',
    createdAt: '2023-03-01',
    updatedAt: '2023-03-05',
    image: 'https://via.placeholder.com/800x400',
  },
];

export const mockLearningResources: LearningResource[] = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'A comprehensive guide to learning React for beginners.',
    type: 'video',
    url: 'https://www.example.com/react-tutorial',
    createdAt: '2023-03-01',
    programId: '101',
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    description: 'An in-depth look at advanced JavaScript topics.',
    type: 'document',
    url: 'https://www.example.com/advanced-js',
    createdAt: '2023-03-05',
    programId: '102',
  },
  {
    id: '3',
    title: 'CSS Best Practices',
    description: 'A collection of best practices for writing clean and maintainable CSS.',
    type: 'link',
    url: 'https://www.example.com/css-best-practices',
    createdAt: '2023-03-10',
    programId: '101',
  },
];

export const mockAcademicPrograms: AcademicProgram[] = [
  {
    id: '101',
    name: 'Computer Science',
    description: 'A comprehensive program covering all aspects of computer science.',
    duration: '4 years',
    resources: [mockLearningResources[0], mockLearningResources[2]],
  },
  {
    id: '102',
    name: 'Business Administration',
    description: 'A program designed to provide a solid foundation in business principles.',
    duration: '3 years',
    resources: [mockLearningResources[1]],
  },
];

export const mockTimetableData: Timetable[] = [
  {
    id: '1',
    jour: 'Lundi',
    heureDebut: '08:00',
    heureFin: '10:00',
    matiere: 'Mathématiques',
    niveau: 1,
    nomClasse: '1A',
  },
  {
    id: '2',
    jour: 'Mardi',
    heureDebut: '10:00',
    heureFin: '12:00',
    matiere: 'Informatique',
    niveau: 1,
    nomClasse: '1A',
  },
  {
    id: '3',
    jour: 'Mercredi',
    heureDebut: '14:00',
    heureFin: '16:00',
    matiere: 'Physique',
    niveau: 2,
    nomClasse: '2B',
  },
];

export const mockEventsData: Event[] = [
  {
    id: '1',
    title: 'Open Day',
    description: 'Join us for our annual open day to explore our campus and programs.',
    startDate: '2023-04-01',
    endDate: '2023-04-01',
    location: 'Main Campus',
    image: 'https://via.placeholder.com/800x400',
    targetAudience: 'everyone',
    requiresRegistration: true,
    registrationLink: 'https://www.example.com/open-day-registration',
    registrations: 50,
  },
  {
    id: '2',
    title: 'Guest Lecture: AI in Education',
    description: 'A lecture by a leading expert on the role of AI in education.',
    startDate: '2023-05-15',
    endDate: '2023-05-15',
    location: 'Auditorium',
    image: 'https://via.placeholder.com/800x400',
    targetAudience: 'professors',
    requiresRegistration: false,
    registrations: 0,
  },
  {
    id: '3',
    title: 'Student Workshop: Web Development',
    description: 'A hands-on workshop for students interested in web development.',
    startDate: '2023-06-10',
    endDate: '2023-06-12',
    location: 'Computer Lab',
    image: 'https://via.placeholder.com/800x400',
    targetAudience: 'students',
    targetCycle: 'Licence',
    targetClasses: ['1A', '2A'],
    targetLevel: 1,
    requiresRegistration: true,
    registrationLink: 'https://www.example.com/web-dev-workshop',
    registrations: 30,
  },
];

export const mockUsers: User[] = generateMockUsers(50);

export const generateMockUsers = (count: number): User[] => {
  const users: User[] = [];
  const roles: Role[] = ['admin', 'teacher', 'student', 'parent'];
  
  for (let i = 0; i < count; i++) {
    const role = roles[Math.floor(Math.random() * roles.length)];
    const gender = Math.random() > 0.5 ? 'men' : 'women';
    const userId = `user-${i + 1}`;
    
    const baseUser = {
      id: userId,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role,
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
      avatar: `https://randomuser.me/api/portraits/${gender}/${i % 99}.jpg`,
      firstName: ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily'][Math.floor(Math.random() * 6)],
      lastName: ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Miller'][Math.floor(Math.random() * 6)],
      phone: `+33 6 ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`,
      address: `${Math.floor(Math.random() * 100) + 1} ${['Main St', 'Oak Avenue', 'Maple Road', 'Cedar Lane'][Math.floor(Math.random() * 4)]}, ${['Paris', 'Lyon', 'Marseille', 'Bordeaux'][Math.floor(Math.random() * 4)]}`,
      nationality: ['Française', 'Américaine', 'Allemande', 'Espagnole', 'Italienne'][Math.floor(Math.random() * 5)],
      isBlocked: Math.random() > 0.9
    };
    
    if (role === 'student') {
      const student: User = {
        ...baseUser,
        dateOfBirth: new Date(Date.now() - Math.random() * 315360000000 - 315360000000).toISOString().split('T')[0],
        desiredLevel: ['Licence', 'Master', 'Ingénierie', 'Doctorat'][Math.floor(Math.random() * 4)] as EducationLevel,
        classe: ['1A Informatique', '2A Gestion', '3A Droit'][Math.floor(Math.random() * 3)],
        cycle: ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'][Math.floor(Math.random() * 5)] as CycleType,
        filiere: ['Informatique', 'Gestion', 'Droit', 'Langues', 'Sciences'][Math.floor(Math.random() * 5)],
        studentCode: `STU${Math.floor(10000 + Math.random() * 90000)}`,
        documents: {
          diploma: Math.random() > 0.5 ? `diploma_${userId}.pdf` : undefined,
          transcripts: Array(Math.floor(Math.random() * 3 + 1)).fill(0).map((_, i) => `transcript_${userId}_${i}.pdf`),
          identityDocument: Math.random() > 0.3 ? `identity_${userId}.pdf` : undefined,
          registrationForm: Math.random() > 0.7 ? `registration_${userId}.pdf` : undefined,
        }
      };
      users.push(student);
    } else if (role === 'parent') {
      const parent: User = {
        ...baseUser,
        relationshipType: ['Père', 'Mère', 'Tuteur', 'Autre'][Math.floor(Math.random() * 4)] as 'Père' | 'Mère' | 'Tuteur' | 'Autre',
        childrenIds: Array(Math.floor(Math.random() * 3 + 1)).fill(0).map(() => `STU${Math.floor(10000 + Math.random() * 90000)}`),
      };
      users.push(parent);
    } else if (role === 'teacher') {
      const teacher: User = {
        ...baseUser,
        taughtSubjects: Array(Math.floor(Math.random() * 3 + 1)).fill(0).map(() => 
          ['Mathématiques', 'Informatique', 'Physique', 'Économie', 'Droit', 'Anglais'][Math.floor(Math.random() * 6)]
        ),
        assignedClasses: Array(Math.floor(Math.random() * 4 + 1)).fill(0).map(() => 
          ['1A Informatique', '2A Gestion', '3A Droit', '1A Langues', '2A Sciences'][Math.floor(Math.random() * 5)]
        ),
      };
      users.push(teacher);
    } else {
      users.push(baseUser);
    }
  }
  
  return users;
};

export const mockClasseFiliereData: ClasseFiliere[] = [
  {
    idClasseFiliere: 'CF1',
    nom: '1ère Année Informatique',
    niveau: 1,
    cycle: 'Licence',
    listeEtudiants: ['STU001', 'STU002', 'STU003'],
  },
  {
    idClasseFiliere: 'CF2',
    nom: '2ème Année Droit',
    niveau: 2,
    cycle: 'Licence',
    listeEtudiants: ['STU004', 'STU005'],
  },
  {
    idClasseFiliere: 'CF3',
    nom: '3ème Année Économie',
    niveau: 3,
    cycle: 'Licence',
    listeEtudiants: ['STU006', 'STU007', 'STU008', 'STU009'],
  },
];

export const mockPreEnrollmentApplications: PreEnrollmentApplication[] = [
  {
    id: 'PEA001',
    firstName: 'Alice',
    lastName: 'Johnson',
    dateOfBirth: '2002-05-15',
    placeOfBirth: 'New York',
    nationality: 'American',
    email: 'alice.johnson@example.com',
    phone: '+12125550011',
    address: '123 Main St, New York, NY 10001',
    desiredLevel: 'Licence',
    desiredProgram: 'Computer Science',
    documents: {
      diploma: 'diploma_alice.pdf',
      transcripts: ['transcript_alice_1.pdf', 'transcript_alice_2.pdf'],
      identityDocument: 'id_alice.pdf',
      applicationForm: 'form_alice.pdf',
      paymentProof: 'payment_alice.pdf',
    },
    paymentMethod: 'credit_card',
    paymentStatus: 'completed',
    applicationStatus: 'approved',
    submittedAt: '2023-08-01',
    reviewedAt: '2023-08-05',
    completedStep: 3,
  },
  {
    id: 'PEA002',
    firstName: 'Bob',
    lastName: 'Smith',
    dateOfBirth: '2001-10-20',
    placeOfBirth: 'Los Angeles',
    nationality: 'American',
    email: 'bob.smith@example.com',
    phone: '+13105550022',
    address: '456 Elm St, Los Angeles, CA 90001',
    desiredLevel: 'Master',
    desiredProgram: 'Business Administration',
    documents: {
      diploma: 'diploma_bob.pdf',
      transcripts: ['transcript_bob_1.pdf', 'transcript_bob_2.pdf'],
      identityDocument: 'id_bob.pdf',
      applicationForm: 'form_bob.pdf',
      paymentProof: 'payment_bob.pdf',
    },
    paymentMethod: 'paypal',
    paymentStatus: 'completed',
    applicationStatus: 'pending',
    submittedAt: '2023-08-10',
    completedStep: 3,
  },
  {
    id: 'PEA003',
    firstName: 'Charlie',
    lastName: 'Brown',
    dateOfBirth: '2003-03-10',
    placeOfBirth: 'Chicago',
    nationality: 'American',
    email: 'charlie.brown@example.com',
    phone: '+17735550033',
    address: '789 Oak St, Chicago, IL 60601',
    desiredLevel: 'Ingénierie',
    desiredProgram: 'Electrical Engineering',
    documents: {
      diploma: 'diploma_charlie.pdf',
      transcripts: ['transcript_charlie_1.pdf', 'transcript_charlie_2.pdf'],
      identityDocument: 'id_charlie.pdf',
      applicationForm: 'form_charlie.pdf',
      paymentProof: 'payment_charlie.pdf',
    },
    paymentMethod: 'bank_transfer',
    paymentStatus: 'pending',
    applicationStatus: 'rejected',
    submittedAt: '2023-08-15',
    completedStep: 3,
  },
];

export const mockAttendance: Attendance[] = [
  {
    id: 'ATT001',
    studentId: 'STU001',
    date: '2024-01-15',
    status: 'present',
    classId: 'CF1',
    subject: 'Mathématiques',
  },
  {
    id: 'ATT002',
    studentId: 'STU002',
    date: '2024-01-15',
    status: 'absent',
    classId: 'CF1',
    subject: 'Mathématiques',
  },
  {
    id: 'ATT003',
    studentId: 'STU003',
    date: '2024-01-15',
    status: 'present',
    classId: 'CF1',
    subject: 'Informatique',
  }
];

export const mockPayments: Payment[] = [
  {
    id: 'PAY001',
    studentId: 'STU001',
    amount: 5000,
    date: '2024-01-10',
    status: 'completed',
    type: 'tuition',
  },
  {
    id: 'PAY002',
    studentId: 'STU002',
    amount: 3000,
    date: '2024-01-15',
    status: 'pending',
    type: 'registration',
  }
];

export const mockGrades: Grade[] = [
  {
    id: 'GRD001',
    studentId: 'STU001',
    subject: 'Mathématiques',
    grade: 15.5,
    semester: '2024-S1',
  },
  {
    id: 'GRD002',
    studentId: 'STU002',
    subject: 'Informatique',
    grade: 17.0,
    semester: '2024-S1',
  }
];

export const mockMessages: Message[] = [
  {
    id: 'MSG001',
    senderId: 'user-1',
    receiverId: 'user-2',
    content: 'Hello, can we discuss the upcoming project?',
    timestamp: '2024-01-15T10:30:00Z',
    read: false,
  },
  {
    id: 'MSG002',
    senderId: 'user-2',
    receiverId: 'user-1',
    content: 'Sure, let\'s schedule a meeting.',
    timestamp: '2024-01-15T11:00:00Z',
    read: true,
  }
];
