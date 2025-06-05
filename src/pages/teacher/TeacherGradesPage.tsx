
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Plus, Edit, Eye, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Student {
  id: string;
  name: string;
  studentCode: string;
  classId: string;
  className: string;
}

interface Grade {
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
  remarks?: string;
  gradeNumber: 1 | 2 | 3; // Numéro de la note (1, 2 ou 3)
}

interface SubjectGrades {
  studentId: string;
  subject: string;
  grades: Grade[];
  average: number;
}

const TeacherGradesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [isAddGradeOpen, setIsAddGradeOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedGradeNumber, setSelectedGradeNumber] = useState<1 | 2 | 3>(1);

  // Mock data
  const teacherClasses = [
    { id: '1', name: 'L1 Info A', subject: 'Mathématiques' },
    { id: '2', name: 'L2 Info B', subject: 'Algorithmique' },
    { id: '3', name: 'M1 Info', subject: 'Bases de données' }
  ];

  const students: Student[] = [
    { id: '1', name: 'Ahmed Ben Ali', studentCode: 'STU001', classId: '1', className: 'L1 Info A' },
    { id: '2', name: 'Fatima Zahra', studentCode: 'STU002', classId: '1', className: 'L1 Info A' },
    { id: '3', name: 'Mohamed Bennani', studentCode: 'STU003', classId: '2', className: 'L2 Info B' },
    { id: '4', name: 'Aisha Diallo', studentCode: 'STU004', classId: '2', className: 'L2 Info B' }
  ];

  const [grades, setGrades] = useState<Grade[]>([
    {
      id: '1',
      studentId: '1',
      studentName: 'Ahmed Ben Ali',
      classId: '1',
      className: 'L1 Info A',
      subject: 'Mathématiques',
      assignmentTitle: 'Note 1',
      grade: 15,
      maxGrade: 20,
      date: '2024-01-15',
      remarks: 'Bon travail',
      gradeNumber: 1
    },
    {
      id: '2',
      studentId: '1',
      studentName: 'Ahmed Ben Ali',
      classId: '1',
      className: 'L1 Info A',
      subject: 'Mathématiques',
      assignmentTitle: 'Note 2',
      grade: 12,
      maxGrade: 20,
      date: '2024-02-15',
      remarks: 'Peut mieux faire',
      gradeNumber: 2
    },
    {
      id: '3',
      studentId: '2',
      studentName: 'Fatima Zahra',
      classId: '1',
      className: 'L1 Info A',
      subject: 'Mathématiques',
      assignmentTitle: 'Note 1',
      grade: 18,
      maxGrade: 20,
      date: '2024-01-15',
      remarks: 'Excellent',
      gradeNumber: 1
    }
  ]);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.studentCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.classId === selectedClass;
    return matchesSearch && matchesClass;
  });

  // Calculer les moyennes par étudiant et par matière
  const getSubjectGrades = (): SubjectGrades[] => {
    const subjectGradesMap = new Map<string, SubjectGrades>();
    
    filteredStudents.forEach(student => {
      const studentGrades = grades.filter(g => 
        g.studentId === student.id && 
        (selectedSubject === 'all' || g.subject === selectedSubject)
      );
      
      // Grouper par matière
      const subjectMap = new Map<string, Grade[]>();
      studentGrades.forEach(grade => {
        const key = grade.subject;
        if (!subjectMap.has(key)) {
          subjectMap.set(key, []);
        }
        subjectMap.get(key)!.push(grade);
      });
      
      subjectMap.forEach((gradeList, subject) => {
        const key = `${student.id}-${subject}`;
        const average = gradeList.length > 0 
          ? gradeList.reduce((sum, g) => sum + (g.grade / g.maxGrade * 20), 0) / gradeList.length 
          : 0;
        
        subjectGradesMap.set(key, {
          studentId: student.id,
          subject,
          grades: gradeList.sort((a, b) => a.gradeNumber - b.gradeNumber),
          average
        });
      });
    });
    
    return Array.from(subjectGradesMap.values());
  };

  const getStudentGrade = (studentId: string, subject: string, gradeNumber: 1 | 2 | 3): Grade | undefined => {
    return grades.find(g => 
      g.studentId === studentId && 
      g.subject === subject && 
      g.gradeNumber === gradeNumber
    );
  };

  const getAvailableGradeNumber = (studentId: string, subject: string): 1 | 2 | 3 | null => {
    const existingGrades = grades.filter(g => g.studentId === studentId && g.subject === subject);
    const usedNumbers = existingGrades.map(g => g.gradeNumber);
    
    for (let i = 1; i <= 3; i++) {
      if (!usedNumbers.includes(i as 1 | 2 | 3)) {
        return i as 1 | 2 | 3;
      }
    }
    return null;
  };

  const handleAddGrade = (studentId: string, subject: string, grade: number, maxGrade: number, remarks: string, gradeNumber: 1 | 2 | 3) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    // Vérifier si la note existe déjà
    const existingGrade = getStudentGrade(studentId, subject, gradeNumber);
    if (existingGrade) {
      toast.error(`La note ${gradeNumber} existe déjà pour cette matière`);
      return;
    }

    const newGrade: Grade = {
      id: Date.now().toString(),
      studentId,
      studentName: student.name,
      classId: student.classId,
      className: student.className,
      subject,
      assignmentTitle: `Note ${gradeNumber}`,
      grade,
      maxGrade,
      date: new Date().toISOString().split('T')[0],
      remarks,
      gradeNumber
    };

    setGrades(prev => [...prev, newGrade]);
    toast.success(`Note ${gradeNumber} ajoutée avec succès`);
    setIsAddGradeOpen(false);
    setSelectedStudent(null);
  };

  const handleDeleteGrade = (gradeId: string) => {
    setGrades(prev => prev.filter(g => g.id !== gradeId));
    toast.success('Note supprimée avec succès');
  };

  const subjectGrades = getSubjectGrades();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Notes</h1>
          <p className="text-gray-600">Attribution et suivi des notes des étudiants (3 notes maximum par matière)</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par nom ou code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger>
                <SelectValue placeholder="Toutes les classes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les classes</SelectItem>
                {teacherClasses.map((classe) => (
                  <SelectItem key={classe.id} value={classe.id}>
                    {classe.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Toutes les matières" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les matières</SelectItem>
                <SelectItem value="Mathématiques">Mathématiques</SelectItem>
                <SelectItem value="Algorithmique">Algorithmique</SelectItem>
                <SelectItem value="Bases de données">Bases de données</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Grades Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Relevé des Notes par Matière</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>Matière</TableHead>
                  <TableHead>Note 1</TableHead>
                  <TableHead>Note 2</TableHead>
                  <TableHead>Note 3</TableHead>
                  <TableHead>Moyenne</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjectGrades.map((sg, index) => {
                  const student = students.find(s => s.id === sg.studentId);
                  const grade1 = getStudentGrade(sg.studentId, sg.subject, 1);
                  const grade2 = getStudentGrade(sg.studentId, sg.subject, 2);
                  const grade3 = getStudentGrade(sg.studentId, sg.subject, 3);
                  const availableGradeNumber = getAvailableGradeNumber(sg.studentId, sg.subject);
                  
                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{student?.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{sg.subject}</Badge>
                      </TableCell>
                      <TableCell>
                        {grade1 ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {grade1.grade}/{grade1.maxGrade}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteGrade(grade1.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {grade2 ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {grade2.grade}/{grade2.maxGrade}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteGrade(grade2.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {grade3 ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {grade3.grade}/{grade3.maxGrade}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteGrade(grade3.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${sg.average >= 16 ? 'text-green-600' : sg.average >= 12 ? 'text-blue-600' : sg.average >= 8 ? 'text-orange-600' : 'text-red-600'}`}>
                          {sg.average.toFixed(1)}/20
                        </span>
                      </TableCell>
                      <TableCell>
                        {availableGradeNumber && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedStudent(student || null);
                                  setSelectedGradeNumber(availableGradeNumber);
                                }}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>
                                  Ajouter Note {availableGradeNumber} - {student?.name} - {sg.subject}
                                </DialogTitle>
                              </DialogHeader>
                              <AddGradeForm
                                student={student!}
                                subject={sg.subject}
                                gradeNumber={availableGradeNumber}
                                onSubmit={(studentId, subject, grade, maxGrade, remarks) => 
                                  handleAddGrade(studentId, subject, grade, maxGrade, remarks, availableGradeNumber)
                                }
                              />
                            </DialogContent>
                          </Dialog>
                        )}
                        {!availableGradeNumber && (
                          <Badge variant="secondary" className="text-xs">
                            Complet
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Students without any grades */}
      <Card>
        <CardHeader>
          <CardTitle>Étudiants sans notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents
                  .filter(student => !grades.some(g => g.studentId === student.id))
                  .map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.studentCode}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.className}</Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedStudent(student);
                                setSelectedGradeNumber(1);
                              }}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Ajouter première note - {student.name}</DialogTitle>
                            </DialogHeader>
                            <AddGradeFormWithSubject
                              student={student}
                              onSubmit={(studentId, subject, grade, maxGrade, remarks) => 
                                handleAddGrade(studentId, subject, grade, maxGrade, remarks, 1)
                              }
                            />
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

interface AddGradeFormProps {
  student: Student;
  subject: string;
  gradeNumber: 1 | 2 | 3;
  onSubmit: (studentId: string, subject: string, grade: number, maxGrade: number, remarks: string) => void;
}

const AddGradeForm: React.FC<AddGradeFormProps> = ({ student, subject, gradeNumber, onSubmit }) => {
  const [grade, setGrade] = useState<number>(0);
  const [maxGrade, setMaxGrade] = useState<number>(20);
  const [remarks, setRemarks] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(student.id, subject, grade, maxGrade, remarks);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="grade">Note obtenue</Label>
          <Input
            id="grade"
            type="number"
            min="0"
            max={maxGrade}
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <Label htmlFor="maxGrade">Note maximale</Label>
          <Input
            id="maxGrade"
            type="number"
            min="1"
            value={maxGrade}
            onChange={(e) => setMaxGrade(Number(e.target.value))}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="remarks">Remarques (optionnel)</Label>
        <Textarea
          id="remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Commentaires sur la performance..."
        />
      </div>
      <Button type="submit" className="w-full">
        Ajouter la note {gradeNumber}
      </Button>
    </form>
  );
};

interface AddGradeFormWithSubjectProps {
  student: Student;
  onSubmit: (studentId: string, subject: string, grade: number, maxGrade: number, remarks: string) => void;
}

const AddGradeFormWithSubject: React.FC<AddGradeFormWithSubjectProps> = ({ student, onSubmit }) => {
  const [grade, setGrade] = useState<number>(0);
  const [maxGrade, setMaxGrade] = useState<number>(20);
  const [remarks, setRemarks] = useState<string>('');
  const [subject, setSubject] = useState<string>('');

  const subjects = ['Mathématiques', 'Algorithmique', 'Bases de données'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject) {
      toast.error('Veuillez sélectionner une matière');
      return;
    }
    onSubmit(student.id, subject, grade, maxGrade, remarks);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="subject">Matière</Label>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Sélectionner une matière" />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((subj) => (
              <SelectItem key={subj} value={subj}>
                {subj}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="grade">Note obtenue</Label>
          <Input
            id="grade"
            type="number"
            min="0"
            max={maxGrade}
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <Label htmlFor="maxGrade">Note maximale</Label>
          <Input
            id="maxGrade"
            type="number"
            min="1"
            value={maxGrade}
            onChange={(e) => setMaxGrade(Number(e.target.value))}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="remarks">Remarques (optionnel)</Label>
        <Textarea
          id="remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Commentaires sur la performance..."
        />
      </div>
      <Button type="submit" className="w-full">
        Ajouter la première note
      </Button>
    </form>
  );
};

export default TeacherGradesPage;
