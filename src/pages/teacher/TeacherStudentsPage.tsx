
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, GraduationCap, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DataTable } from '@/components/ui/data-table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { User as StudentType } from '@/types';
import { useAuth } from '@/components/AuthContext';

// Mock data pour les étudiants des classes assignées à l'enseignant
const mockStudents: StudentType[] = [
  {
    id: 'student-1',
    name: 'Alice Martin',
    firstName: 'Alice',
    lastName: 'Martin',
    email: 'alice.martin@student.timeuniv.fr',
    role: 'student',
    phone: '+33 6 12 34 56 78',
    address: '123 Rue de la Paix, 75001 Paris',
    nationality: 'Française',
    createdAt: '2024-01-15T10:00:00Z',
    dateOfBirth: '2002-03-15',
    studentCode: 'STU001',
    classe: 'L3 Informatique',
    cycle: 'Licence',
    filiere: 'Informatique',
    desiredLevel: 'Licence'
  },
  {
    id: 'student-2',
    name: 'Pierre Dupont',
    firstName: 'Pierre',
    lastName: 'Dupont',
    email: 'pierre.dupont@student.timeuniv.fr',
    role: 'student',
    phone: '+33 6 23 45 67 89',
    address: '456 Avenue des Champs, 75008 Paris',
    nationality: 'Française',
    createdAt: '2024-01-20T14:30:00Z',
    dateOfBirth: '2001-07-22',
    studentCode: 'STU002',
    classe: 'L3 Informatique',
    cycle: 'Licence',
    filiere: 'Informatique',
    desiredLevel: 'Licence'
  },
  {
    id: 'student-3',
    name: 'Sophie Bernard',
    firstName: 'Sophie',
    lastName: 'Bernard',
    email: 'sophie.bernard@student.timeuniv.fr',
    role: 'student',
    phone: '+33 6 34 56 78 90',
    address: '789 Boulevard Saint-Germain, 75006 Paris',
    nationality: 'Française',
    createdAt: '2024-02-01T09:15:00Z',
    dateOfBirth: '2002-11-08',
    studentCode: 'STU003',
    classe: 'M1 Intelligence Artificielle',
    cycle: 'Master',
    filiere: 'Intelligence Artificielle',
    desiredLevel: 'Master'
  },
  {
    id: 'student-4',
    name: 'Lucas Moreau',
    firstName: 'Lucas',
    lastName: 'Moreau',
    email: 'lucas.moreau@student.timeuniv.fr',
    role: 'student',
    phone: '+33 6 45 67 89 01',
    address: '321 Rue du Faubourg, 75011 Paris',
    nationality: 'Française',
    createdAt: '2024-02-10T16:45:00Z',
    dateOfBirth: '2001-12-03',
    studentCode: 'STU004',
    classe: 'M1 Intelligence Artificielle',
    cycle: 'Master',
    filiere: 'Intelligence Artificielle',
    desiredLevel: 'Master'
  }
];

const TeacherStudentsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [students] = useState<StudentType[]>(mockStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentType | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Filtrer les étudiants par recherche (nom ou code étudiant)
  const filteredStudents = students.filter(student => {
    const query = searchQuery.toLowerCase();
    return (
      student.firstName?.toLowerCase().includes(query) ||
      student.lastName?.toLowerCase().includes(query) ||
      student.studentCode?.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query)
    );
  });

  // Grouper les étudiants par classe
  const studentsByClass = filteredStudents.reduce((acc, student) => {
    const className = student.classe || 'Non assigné';
    if (!acc[className]) {
      acc[className] = [];
    }
    acc[className].push(student);
    return acc;
  }, {} as Record<string, StudentType[]>);

  const handleViewProfile = (student: StudentType) => {
    setSelectedStudent(student);
    setIsProfileOpen(true);
  };

  const columns = [
    {
      header: 'Étudiant',
      accessorKey: 'name' as keyof StudentType,
      cell: (student: StudentType) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={student.avatar} alt={`${student.firstName} ${student.lastName}`} />
            <AvatarFallback className="bg-blue-100 text-blue-600">
              {student.firstName?.charAt(0)}{student.lastName?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{student.firstName} {student.lastName}</div>
            <div className="text-sm text-muted-foreground">{student.studentCode}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Email',
      accessorKey: 'email' as keyof StudentType,
    },
    {
      header: 'Classe',
      accessorKey: 'classe' as keyof StudentType,
      cell: (student: StudentType) => (
        <Badge variant="outline" className="bg-blue-50 text-blue-700">
          {student.classe}
        </Badge>
      )
    },
    {
      header: 'Cycle',
      accessorKey: 'cycle' as keyof StudentType,
      cell: (student: StudentType) => (
        <Badge variant="secondary">
          {student.cycle}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof StudentType,
      cell: (student: StudentType) => (
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleViewProfile(student)}
        >
          <User className="h-4 w-4 mr-2" />
          Voir le profil
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes Étudiants</h1>
          <p className="text-gray-600">
            Gérez les étudiants de vos classes assignées
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Rechercher par nom ou code étudiant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full md:w-80"
            />
          </div>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Étudiants</p>
                <p className="text-xl font-semibold">{filteredStudents.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Classes Assignées</p>
                <p className="text-xl font-semibold">{Object.keys(studentsByClass).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Actifs ce mois</p>
                <p className="text-xl font-semibold">{filteredStudents.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des étudiants par classe */}
      <div className="space-y-6">
        {Object.entries(studentsByClass).map(([className, classStudents]) => (
          <Card key={className}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-blue-600" />
                {className}
                <Badge variant="secondary" className="ml-2">
                  {classStudents.length} étudiant{classStudents.length > 1 ? 's' : ''}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={classStudents}
                onRowClick={handleViewProfile}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Dialog de profil étudiant */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Profil de l'étudiant</DialogTitle>
          </DialogHeader>
          
          {selectedStudent && (
            <div className="space-y-6">
              {/* En-tête du profil */}
              <div className="flex items-start gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={selectedStudent.avatar} alt={`${selectedStudent.firstName} ${selectedStudent.lastName}`} />
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                    {selectedStudent.firstName?.charAt(0)}{selectedStudent.lastName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h3>
                  <p className="text-gray-600">{selectedStudent.studentCode}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {selectedStudent.classe}
                    </Badge>
                    <Badge variant="secondary">
                      {selectedStudent.cycle}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Informations personnelles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Informations personnelles</h4>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{selectedStudent.email}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{selectedStudent.phone}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{selectedStudent.address}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>Né(e) le {new Date(selectedStudent.dateOfBirth || '').toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Informations académiques</h4>
                  
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Filière:</span>
                      <span className="ml-2">{selectedStudent.filiere}</span>
                    </div>
                    <div>
                      <span className="font-medium">Cycle:</span>
                      <span className="ml-2">{selectedStudent.cycle}</span>
                    </div>
                    <div>
                      <span className="font-medium">Classe:</span>
                      <span className="ml-2">{selectedStudent.classe}</span>
                    </div>
                    <div>
                      <span className="font-medium">Nationalité:</span>
                      <span className="ml-2">{selectedStudent.nationality}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Envoyer un message
                </Button>
                <Button variant="outline" className="flex-1">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Voir les notes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeacherStudentsPage;
