
import React, { useState } from 'react';
import { UserCheck, UserX, Clock, Calendar, Search, Save } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Attendance } from '@/types/messaging';
import { useToast } from '@/hooks/use-toast';

const mockStudents = [
  { id: 'student-1', name: 'Alice Martin', class: 'L3 Informatique', avatar: '' },
  { id: 'student-2', name: 'Pierre Dupont', class: 'L3 Informatique', avatar: '' },
  { id: 'student-3', name: 'Sophie Bernard', class: 'L2 Mathématiques', avatar: '' },
  { id: 'student-4', name: 'Lucas Moreau', class: 'L2 Mathématiques', avatar: '' }
];

const TeacherAttendancePage: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [attendance, setAttendance] = useState<Record<string, { status: 'present' | 'absent' | 'late', remarks: string }>>({});
  const { toast } = useToast();

  const classes = [
    { id: 'l3-info', name: 'L3 Informatique', subject: 'Informatique' },
    { id: 'l2-math', name: 'L2 Mathématiques', subject: 'Mathématiques' },
    { id: 'l1-physics', name: 'L1 Physique', subject: 'Physique' }
  ];

  const filteredStudents = selectedClass 
    ? mockStudents.filter(student => {
        const cls = classes.find(c => c.id === selectedClass);
        return student.class === cls?.name;
      })
    : [];

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status
      }
    }));
  };

  const handleRemarksChange = (studentId: string, remarks: string) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        remarks
      }
    }));
  };

  const handleSave = () => {
    if (!selectedClass || !selectedSubject) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner une classe et une matière.",
        variant: "destructive"
      });
      return;
    }

    // Simulate saving attendance
    toast({
      title: "Succès",
      description: "La fiche de présence a été enregistrée."
    });
  };

  const getStatusColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'bg-green-500';
      case 'absent': return 'bg-red-500';
      case 'late': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return <UserCheck className="h-4 w-4" />;
      case 'absent': return <UserX className="h-4 w-4" />;
      case 'late': return <Clock className="h-4 w-4" />;
      default: return <UserCheck className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Présences</h1>
          <p className="text-gray-600">
            Prenez les présences de vos étudiants
          </p>
        </div>
        
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Enregistrer
        </Button>
      </div>

      {/* Sélection de la classe et date */}
      <Card>
        <CardHeader>
          <CardTitle>Paramètres de la séance</CardTitle>
          <CardDescription>
            Sélectionnez la classe, la matière et la date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Classe</Label>
              <Select value={selectedClass} onValueChange={(value) => {
                setSelectedClass(value);
                const cls = classes.find(c => c.id === value);
                setSelectedSubject(cls?.subject || '');
                setAttendance({});
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map(cls => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="subject">Matière</Label>
              <Input
                id="subject"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                placeholder="Matière enseignée"
              />
            </div>
            
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des étudiants */}
      {selectedClass && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-blue-600" />
              Fiche de présence - {classes.find(c => c.id === selectedClass)?.name}
            </CardTitle>
            <CardDescription>
              {new Date(selectedDate).toLocaleDateString('fr-FR')} - {selectedSubject}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredStudents.map((student) => {
                const studentAttendance = attendance[student.id] || { status: 'present', remarks: '' };
                
                return (
                  <div key={student.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={student.avatar} alt={student.name} />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <h4 className="font-medium">{student.name}</h4>
                      <p className="text-sm text-gray-600">{student.class}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant={studentAttendance.status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleAttendanceChange(student.id, 'present')}
                        className={studentAttendance.status === 'present' ? 'bg-green-500 hover:bg-green-600' : ''}
                      >
                        <UserCheck className="h-4 w-4 mr-1" />
                        Présent
                      </Button>
                      
                      <Button
                        variant={studentAttendance.status === 'late' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleAttendanceChange(student.id, 'late')}
                        className={studentAttendance.status === 'late' ? 'bg-orange-500 hover:bg-orange-600' : ''}
                      >
                        <Clock className="h-4 w-4 mr-1" />
                        Retard
                      </Button>
                      
                      <Button
                        variant={studentAttendance.status === 'absent' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleAttendanceChange(student.id, 'absent')}
                        className={studentAttendance.status === 'absent' ? 'bg-red-500 hover:bg-red-600' : ''}
                      >
                        <UserX className="h-4 w-4 mr-1" />
                        Absent
                      </Button>
                    </div>
                    
                    <div className="w-48">
                      <Textarea
                        placeholder="Remarques (optionnel)"
                        value={studentAttendance.remarks}
                        onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                        rows={1}
                        className="text-sm"
                      />
                    </div>
                  </div>
                );
              })}
              
              {filteredStudents.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  Aucun étudiant trouvé pour cette classe
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {!selectedClass && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <p className="text-gray-500">
              Sélectionnez une classe pour commencer à prendre les présences
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeacherAttendancePage;
