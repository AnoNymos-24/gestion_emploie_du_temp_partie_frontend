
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
import { Search, Plus, Edit, Eye } from 'lucide-react';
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
}

const TeacherGradesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedAssignment, setSelectedAssignment] = useState<string>('');
  const [isAddGradeOpen, setIsAddGradeOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Mock data - would come from API
  const teacherClasses = [
    { id: '1', name: 'L1 Info A', subject: 'Mathématiques' },
    { id: '2', name: 'L2 Info B', subject: 'Algorithmique' },
    { id: '3', name: 'M1 Info', subject: 'Bases de données' }
  ];

  const assignments = [
    { id: '1', title: 'Devoir 1 - Mathématiques', type: 'homework', classId: '1' },
    { id: '2', title: 'TP 1 - Algorithmique', type: 'tp', classId: '2' },
    { id: '3', title: 'TD 1 - Bases de données', type: 'td', classId: '3' }
  ];

  const students: Student[] = [
    { id: '1', name: 'Ahmed Ben Ali', studentCode: 'STU001', classId: '1', className: 'L1 Info A' },
    { id: '2', name: 'Fatima Zahra', studentCode: 'STU002', classId: '1', className: 'L1 Info A' },
    { id: '3', name: 'Mohamed Bennani', studentCode: 'STU003', classId: '2', className: 'L2 Info B' }
  ];

  const grades: Grade[] = [
    {
      id: '1',
      studentId: '1',
      studentName: 'Ahmed Ben Ali',
      classId: '1',
      className: 'L1 Info A',
      subject: 'Mathématiques',
      assignmentTitle: 'Devoir 1',
      grade: 15,
      maxGrade: 20,
      date: '2024-01-15',
      remarks: 'Bon travail'
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.studentCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.classId === selectedClass;
    return matchesSearch && matchesClass;
  });

  const handleAddGrade = (studentId: string, grade: number, maxGrade: number, remarks: string) => {
    if (!selectedAssignment) {
      toast.error('Veuillez sélectionner un devoir');
      return;
    }

    const assignment = assignments.find(a => a.id === selectedAssignment);
    if (!assignment) return;

    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newGrade: Grade = {
      id: Date.now().toString(),
      studentId,
      studentName: student.name,
      classId: student.classId,
      className: student.className,
      subject: teacherClasses.find(c => c.id === student.classId)?.subject || '',
      assignmentTitle: assignment.title,
      grade,
      maxGrade,
      date: new Date().toISOString().split('T')[0],
      remarks
    };

    console.log('Adding grade:', newGrade);
    toast.success('Note ajoutée avec succès');
    setIsAddGradeOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Notes</h1>
          <p className="text-gray-600">Attribution et suivi des notes des étudiants</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                <SelectItem value="math">Mathématiques</SelectItem>
                <SelectItem value="algo">Algorithmique</SelectItem>
                <SelectItem value="db">Bases de données</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedAssignment} onValueChange={setSelectedAssignment}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un devoir" />
              </SelectTrigger>
              <SelectContent>
                {assignments.map((assignment) => (
                  <SelectItem key={assignment.id} value={assignment.id}>
                    {assignment.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Étudiants</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Dernière note</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => {
                  const lastGrade = grades.find(g => g.studentId === student.id);
                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.studentCode}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.className}</Badge>
                      </TableCell>
                      <TableCell>
                        {lastGrade ? (
                          <span className="text-sm">
                            {lastGrade.grade}/{lastGrade.maxGrade}
                          </span>
                        ) : (
                          <span className="text-gray-400">Aucune note</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedStudent(student)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Ajouter une note - {student.name}</DialogTitle>
                              </DialogHeader>
                              <AddGradeForm 
                                student={student}
                                onSubmit={handleAddGrade}
                                assignments={assignments.filter(a => a.classId === student.classId)}
                              />
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Grades History */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>Classe</TableHead>
                  <TableHead>Devoir</TableHead>
                  <TableHead>Note</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Remarques</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grades.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell className="font-medium">{grade.studentName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{grade.className}</Badge>
                    </TableCell>
                    <TableCell>{grade.assignmentTitle}</TableCell>
                    <TableCell>
                      <span className="font-semibold">
                        {grade.grade}/{grade.maxGrade}
                      </span>
                    </TableCell>
                    <TableCell>{new Date(grade.date).toLocaleDateString('fr-FR')}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {grade.remarks || '-'}
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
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
  onSubmit: (studentId: string, grade: number, maxGrade: number, remarks: string) => void;
  assignments: Array<{ id: string; title: string; type: string; classId: string }>;
}

const AddGradeForm: React.FC<AddGradeFormProps> = ({ student, onSubmit, assignments }) => {
  const [grade, setGrade] = useState<number>(0);
  const [maxGrade, setMaxGrade] = useState<number>(20);
  const [remarks, setRemarks] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(student.id, grade, maxGrade, remarks);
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
        Ajouter la note
      </Button>
    </form>
  );
};

export default TeacherGradesPage;
