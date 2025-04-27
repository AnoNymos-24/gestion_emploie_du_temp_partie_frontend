import { 
  User, 
  Article, 
  LearningResource, 
  AcademicProgram, 
  Timetable, 
  Event, 
  Message,
  Payment,
  Grade,
  Attendance,
  SocialMedia,
  SiteContent
} from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@learnverse.com',
    role: 'admin',
    createdAt: '2023-01-01T00:00:00.000Z',
    avatar: '/placeholder.svg'
  },
  {
    id: '2',
    name: 'Teacher One',
    email: 'teacher1@learnverse.com',
    role: 'teacher',
    createdAt: '2023-01-02T00:00:00.000Z',
    avatar: '/placeholder.svg'
  },
  {
    id: '3',
    name: 'Student One',
    email: 'student1@learnverse.com',
    role: 'student',
    createdAt: '2023-01-03T00:00:00.000Z',
    avatar: '/placeholder.svg'
  },
  {
    id: '4',
    name: 'Parent One',
    email: 'parent1@learnverse.com',
    role: 'parent',
    createdAt: '2023-01-04T00:00:00.000Z',
    avatar: '/placeholder.svg'
  },
  {
    id: '5',
    name: 'Student Two',
    email: 'student2@learnverse.com',
    role: 'student',
    createdAt: '2023-01-05T00:00:00.000Z',
    avatar: '/placeholder.svg'
  }
];

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Welcome to LearnVerse',
    content: 'This is a welcome article for all new users of the LearnVerse platform.',
    author: 'Admin User',
    createdAt: '2023-02-01T00:00:00.000Z',
    updatedAt: '2023-02-01T00:00:00.000Z',
    image: '/placeholder.svg'
  },
  {
    id: '2',
    title: 'Tips for Effective Learning',
    content: 'Here are some tips for effective learning on our platform.',
    author: 'Teacher One',
    createdAt: '2023-02-02T00:00:00.000Z',
    updatedAt: '2023-02-03T00:00:00.000Z',
    image: '/placeholder.svg'
  },
  {
    id: '3',
    title: 'Upcoming Features',
    content: 'Learn about the exciting new features coming to LearnVerse.',
    author: 'Admin User',
    createdAt: '2023-02-04T00:00:00.000Z',
    updatedAt: '2023-02-04T00:00:00.000Z',
    image: '/placeholder.svg'
  }
];

export const mockLearningResources: LearningResource[] = [
  {
    id: '1',
    title: 'Introduction to Mathematics',
    description: 'A comprehensive introduction to basic mathematics concepts.',
    type: 'document',
    url: '/documents/math-intro.pdf',
    createdAt: '2023-03-01T00:00:00.000Z',
    programId: '1'
  },
  {
    id: '2',
    title: 'Science Fundamentals',
    description: 'Learn the basics of physical and biological sciences.',
    type: 'video',
    url: 'https://example.com/videos/science-fundamentals',
    createdAt: '2023-03-02T00:00:00.000Z',
    programId: '2'
  },
  {
    id: '3',
    title: 'History Timeline',
    description: 'An interactive timeline of major historical events.',
    type: 'link',
    url: 'https://example.com/history-timeline',
    createdAt: '2023-03-03T00:00:00.000Z',
    programId: '3'
  }
];

export const mockAcademicPrograms: AcademicProgram[] = [
  {
    id: '1',
    name: 'Elementary Mathematics',
    description: 'Foundation course in mathematics for elementary students.',
    duration: '1 year',
    resources: [mockLearningResources[0]]
  },
  {
    id: '2',
    name: 'General Science',
    description: 'Introduction to scientific concepts and principles.',
    duration: '1 year',
    resources: [mockLearningResources[1]]
  },
  {
    id: '3',
    name: 'World History',
    description: 'Overview of major historical events and civilizations.',
    duration: '1 year',
    resources: [mockLearningResources[2]]
  }
];

export const mockTimetables: Timetable[] = [
  {
    id: '1',
    class: 'Grade 5A',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    subject: 'Mathematics',
    teacher: 'Teacher One'
  },
  {
    id: '2',
    class: 'Grade 5A',
    day: 'Monday',
    startTime: '10:30',
    endTime: '11:30',
    subject: 'Science',
    teacher: 'Teacher Two'
  },
  {
    id: '3',
    class: 'Grade 5A',
    day: 'Tuesday',
    startTime: '09:00',
    endTime: '10:00',
    subject: 'History',
    teacher: 'Teacher Three'
  },
  {
    id: '4',
    class: 'Grade 6B',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    subject: 'English',
    teacher: 'Teacher Four'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Annual Science Fair',
    description: 'Showcase your science projects and innovations.',
    date: '2023-05-15',
    time: '10:00',
    location: 'School Auditorium',
    registrations: 25
  },
  {
    id: '2',
    title: 'Parent-Teacher Meeting',
    description: 'Discuss student progress and concerns with teachers.',
    date: '2023-05-20',
    time: '14:00',
    location: 'School Hall',
    registrations: 42
  },
  {
    id: '3',
    title: 'Sports Day',
    description: 'Annual sports competition with various athletic events.',
    date: '2023-06-10',
    time: '09:00',
    location: 'School Playground',
    registrations: 78
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'Admin User',
    recipient: 'All Teachers',
    subject: 'New Curriculum Updates',
    content: 'Please review the updated curriculum guidelines for the upcoming semester.',
    read: false,
    createdAt: '2023-04-01T10:00:00.000Z'
  },
  {
    id: '2',
    sender: 'Parent One',
    recipient: 'Teacher One',
    subject: 'Regarding Student Progress',
    content: 'I would like to discuss my child\'s progress in mathematics.',
    read: true,
    createdAt: '2023-04-02T14:30:00.000Z'
  },
  {
    id: '3',
    sender: 'Teacher One',
    recipient: 'Admin User',
    subject: 'Resource Request',
    content: 'We need additional science equipment for the upcoming practical sessions.',
    read: false,
    createdAt: '2023-04-03T09:15:00.000Z'
  }
];

export const mockPayments: Payment[] = [
  {
    id: '1',
    studentId: '3',
    studentName: 'Student One',
    amount: 500,
    date: '2023-06-05',
    status: 'completed',
    receiptUrl: '/receipts/payment1.pdf'
  },
  {
    id: '2',
    studentId: '5',
    studentName: 'Student Two',
    amount: 500,
    date: '2023-06-06',
    status: 'pending'
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Student One',
    amount: 250,
    date: '2023-06-10',
    status: 'completed',
    receiptUrl: '/receipts/payment3.pdf'
  }
];

export const mockGrades: Grade[] = [
  {
    id: '1',
    studentId: '3',
    studentName: 'Student One',
    subject: 'Mathematics',
    score: 85,
    maxScore: 100,
    term: 'First',
    year: '2023'
  },
  {
    id: '2',
    studentId: '3',
    studentName: 'Student One',
    subject: 'Science',
    score: 92,
    maxScore: 100,
    term: 'First',
    year: '2023'
  },
  {
    id: '3',
    studentId: '5',
    studentName: 'Student Two',
    subject: 'Mathematics',
    score: 78,
    maxScore: 100,
    term: 'First',
    year: '2023'
  }
];

export const mockAttendance: Attendance[] = [
  {
    id: '1',
    studentId: '3',
    studentName: 'Student One',
    class: 'Grade 5A',
    date: '2023-06-01',
    status: 'present'
  },
  {
    id: '2',
    studentId: '5',
    studentName: 'Student Two',
    class: 'Grade 6B',
    date: '2023-06-01',
    status: 'absent'
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Student One',
    class: 'Grade 5A',
    date: '2023-06-02',
    status: 'present'
  }
];

export const mockSocialMedia: SocialMedia[] = [
  {
    platform: 'Facebook',
    url: 'https://facebook.com/learnverse',
    icon: 'facebook'
  },
  {
    platform: 'Instagram',
    url: 'https://instagram.com/learnverse',
    icon: 'instagram'
  },
  {
    platform: 'Twitter',
    url: 'https://twitter.com/learnverse',
    icon: 'twitter'
  }
];

export const mockSiteContent: SiteContent = {
  name: 'LearnVerse',
  description: 'A comprehensive learning management system for schools and educational institutions.',
  logo: '/logo.svg',
  primaryColor: '#6366F1',
  secondaryColor: '#3B82F6',
  tertiaryColor: '#8B5CF6',
  socialMedia: mockSocialMedia
};

// Function to generate mock users
export const generateMockUsers = (count: number) => {
  const roles: Array<'admin' | 'student' | 'teacher' | 'parent'> = ['admin', 'student', 'teacher', 'parent'];
  const users = [];
  
  for (let i = 0; i < count; i++) {
    const role = roles[Math.floor(Math.random() * roles.length)];
    const id = `user_${i + 1}`;
    const firstName = `Prénom${i + 1}`;
    const lastName = `Nom${i + 1}`;
    const createdAt = new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString();
    const isBlocked = Math.random() > 0.9;
    
    const commonFields = {
      id,
      email: `utilisateur${i + 1}@example.com`,
      role,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      createdAt,
      phone: `+33 ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}`,
      avatar: Math.random() > 0.3 ? `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg` : undefined,
      address: `${Math.floor(Math.random() * 100)} Rue ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}, ${10000 + Math.floor(Math.random() * 90000)} Ville ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      nationality: 'Française',
      isBlocked,
    };
    
    // Additional role-specific fields
    if (role === 'student') {
      const studentFields = {
        ...commonFields,
        dateOfBirth: new Date(Date.now() - (18 + Math.floor(Math.random() * 10)) * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        studentCode: `ETU${2023000 + i}`,
        cycle: ['Licence', 'Master', 'Ingénierie', 'Doctorat'][Math.floor(Math.random() * 4)],
        filiere: ['Informatique', 'Droit', 'Économie', 'Langues', 'Sciences Politiques'][Math.floor(Math.random() * 5)],
        classe: `${Math.floor(Math.random() * 3) + 1}ème Année ${['Informatique', 'Droit', 'Économie'][Math.floor(Math.random() * 3)]}`,
        documents: {
          diploma: Math.random() > 0.3 ? `document_diploma_${id}.pdf` : undefined,
          transcripts: Math.random() > 0.3 ? [
            `document_transcript1_${id}.pdf`,
            Math.random() > 0.5 ? `document_transcript2_${id}.pdf` : undefined,
          ].filter(Boolean) as string[] : [],
          identityDocument: Math.random() > 0.3 ? `document_identity_${id}.pdf` : undefined,
          registrationForm: Math.random() > 0.3 ? `document_registration_${id}.pdf` : undefined,
        },
      };
      users.push(studentFields);
    } else if (role === 'parent') {
      const parentFields = {
        ...commonFields,
        relationshipType: ['Père', 'Mère', 'Tuteur', 'Autre'][Math.floor(Math.random() * 4)],
        childrenIds: Array.from({ length: 1 + Math.floor(Math.random() * 3) }, (_, j) => `ETU${2023000 + j + 10}`),
      };
      users.push(parentFields);
    } else if (role === 'teacher') {
      const teacherFields = {
        ...commonFields,
        taughtSubjects: Array.from(
          { length: 1 + Math.floor(Math.random() * 3) },
          (_, j) => ['Mathématiques', 'Informatique', 'Droit', 'Économie', 'Langues', 'Physique', 'Chimie'][Math.floor(Math.random() * 7)]
        ),
        assignedClasses: Array.from(
          { length: 1 + Math.floor(Math.random() * 3) },
          (_, j) => `${Math.floor(Math.random() * 3) + 1}ème Année ${['Informatique', 'Droit', 'Économie'][Math.floor(Math.random() * 3)]}`
        ),
      };
      users.push(teacherFields);
    } else {
      users.push(commonFields);
    }
  }
  
  return users;
};
