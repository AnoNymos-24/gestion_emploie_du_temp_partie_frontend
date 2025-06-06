
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/ui/data-table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FileText, Printer, Search, Download } from 'lucide-react';
import { toast } from 'sonner';

interface StudentGrade {
  id: string;
  studentName: string;
  studentId: string;
  class: string;
  cycle: string;
  subjects: {
    [subject: string]: {
      note1?: number;
      note2?: number;
      note3?: number;
      average: number;
    };
  };
  overallAverage: number;
  semester: string;
  year: string;
}

const mockGrades: StudentGrade[] = [
  {
    id: '1',
    studentName: 'Jean Dupont',
    studentId: 'ETU001',
    class: 'L1 Informatique',
    cycle: 'Licence',
    subjects: {
      'Mathématiques': { note1: 15, note2: 12, note3: 14, average: 13.67 },
      'Algorithmique': { note1: 16, note2: 15, note3: 17, average: 16 },
      'Anglais': { note1: 13, note2: 14, average: 13.5 },
    },
    overallAverage: 14.39,
    semester: 'S1',
    year: '2024'
  },
  {
    id: '2',
    studentName: 'Marie Martin',
    studentId: 'ETU002',
    class: 'M1 Génie Logiciel',
    cycle: 'Master',
    subjects: {
      'Architecture Logicielle': { note1: 17, note2: 16, note3: 18, average: 17 },
      'Gestion de Projet': { note1: 15, note2: 14, average: 14.5 },
      'Base de Données': { note1: 16, note2: 17, note3: 15, average: 16 },
    },
    overallAverage: 15.83,
    semester: 'S1',
    year: '2024'
  }
];

const GradesPage: React.FC = () => {
  const [grades, setGrades] = useState<StudentGrade[]>(mockGrades);
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredGrades = grades.filter(grade => {
    const matchesClass = selectedClass === 'all' || grade.class === selectedClass;
    const matchesSearch = searchQuery === '' || 
      grade.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      grade.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesClass && matchesSearch;
  });

  const generateTranscript = (student: StudentGrade) => {
    console.log(`Génération du relevé de notes pour ${student.studentName}`);
    toast.success(`Relevé de notes généré pour ${student.studentName}`);
    // Ici, on intégrerait une bibliothèque comme jsPDF pour générer le PDF
  };

  const printTranscript = (student: StudentGrade) => {
    console.log(`Impression du relevé de notes pour ${student.studentName}`);
    toast.success(`Impression en cours pour ${student.studentName}`);
  };

  const columns = [
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof StudentGrade,
      cell: (grade: StudentGrade) => (
        <div>
          <div className="font-medium">{grade.studentName}</div>
          <div className="text-sm text-muted-foreground">{grade.studentId}</div>
        </div>
      )
    },
    {
      header: 'Classe',
      accessorKey: 'class' as keyof StudentGrade,
    },
    {
      header: 'Cycle',
      accessorKey: 'cycle' as keyof StudentGrade,
    },
    {
      header: 'Matières',
      accessorKey: 'subjects' as keyof StudentGrade,
      cell: (grade: StudentGrade) => (
        <div className="space-y-1">
          {Object.entries(grade.subjects).map(([subject, scores]) => (
            <div key={subject} className="text-sm">
              <span className="font-medium">{subject}:</span>
              <span className="ml-2">
                {scores.note1 && `${scores.note1}`}
                {scores.note2 && ` | ${scores.note2}`}
                {scores.note3 && ` | ${scores.note3}`}
                <span className="font-medium text-blue-600 ml-2">
                  (Moy: {scores.average.toFixed(2)})
                </span>
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      header: 'Moyenne Générale',
      accessorKey: 'overallAverage' as keyof StudentGrade,
      cell: (grade: StudentGrade) => (
        <div className="font-bold text-lg">
          {grade.overallAverage.toFixed(2)}/20
        </div>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof StudentGrade,
      cell: (grade: StudentGrade) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => generateTranscript(grade)}
          >
            <Download className="h-4 w-4 mr-1" />
            PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => printTranscript(grade)}
          >
            <Printer className="h-4 w-4 mr-1" />
            Imprimer
          </Button>
        </div>
      )
    }
  ];

  const classes = [...new Set(grades.map(grade => grade.class))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestion des Notes</h1>
        <p className="text-muted-foreground">
          Consultez et imprimez les relevés de notes des étudiants
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Étudiants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{grades.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Moyenne Générale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(grades.reduce((sum, g) => sum + g.overallAverage, 0) / grades.length).toFixed(2)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Étudiants &gt; 15/20</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {grades.filter(g => g.overallAverage >= 15).length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Étudiants &lt; 10/20</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {grades.filter(g => g.overallAverage < 10).length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle>Relevés de notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
            <div className="flex items-center gap-2">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filtrer par classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  {classes.map(className => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Rechercher par nom ou ID étudiant..." 
                className="pl-8" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <DataTable 
            columns={columns} 
            data={filteredGrades}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default GradesPage;
