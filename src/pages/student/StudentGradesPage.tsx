
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { GraduationCap, Download } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface Grade {
  id: string;
  subject: string;
  subjectCode: string;
  type: 'devoir1' | 'devoir2' | 'examen';
  title: string;
  grade: number;
  maxGrade: number;
  coefficient: number;
  date: string;
  teacher: string;
  semester: string;
  year: string;
}

interface SubjectSummary {
  subject: string;
  subjectCode: string;
  teacher: string;
  grades: {
    devoir1?: Grade;
    devoir2?: Grade;
    examen?: Grade;
  };
  average: number;
  coefficient: number;
}

const mockGrades: Grade[] = [
  {
    id: '1',
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    type: 'devoir1',
    title: 'Devoir 1',
    grade: 14,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-04-15T14:00:00Z',
    teacher: 'Prof. Diallo',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '2',
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    type: 'devoir2',
    title: 'Devoir 2',
    grade: 15,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-05-15T14:00:00Z',
    teacher: 'Prof. Diallo',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '3',
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    type: 'examen',
    title: 'Examen final',
    grade: 16,
    maxGrade: 20,
    coefficient: 3,
    date: '2024-05-20T10:00:00Z',
    teacher: 'Prof. Diallo',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '4',
    subject: 'Physique',
    subjectCode: 'PHYS201',
    type: 'devoir1',
    title: 'Devoir 1',
    grade: 17,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-04-18T08:00:00Z',
    teacher: 'Prof. Keita',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '5',
    subject: 'Physique',
    subjectCode: 'PHYS201',
    type: 'examen',
    title: 'Examen final',
    grade: 18,
    maxGrade: 20,
    coefficient: 3,
    date: '2024-05-18T08:00:00Z',
    teacher: 'Prof. Keita',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '6',
    subject: 'Chimie',
    subjectCode: 'CHEM201',
    type: 'devoir1',
    title: 'Devoir 1',
    grade: 11,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-04-12T10:00:00Z',
    teacher: 'Prof. Coulibaly',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '7',
    subject: 'Chimie',
    subjectCode: 'CHEM201',
    type: 'devoir2',
    title: 'Devoir 2',
    grade: 13,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-05-10T10:00:00Z',
    teacher: 'Prof. Coulibaly',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '8',
    subject: 'Chimie',
    subjectCode: 'CHEM201',
    type: 'examen',
    title: 'Examen final',
    grade: 12,
    maxGrade: 20,
    coefficient: 3,
    date: '2024-05-12T10:00:00Z',
    teacher: 'Prof. Coulibaly',
    semester: 'S2',
    year: '2024'
  }
];

const StudentGradesPage: React.FC = () => {
  const [grades] = useState<Grade[]>(mockGrades);
  const [selectedSemester, setSelectedSemester] = useState<string>('all');
  const isMobile = useIsMobile();

  const getGradeColor = (grade: number, maxGrade: number) => {
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  // Filtrer les notes
  const filteredGrades = grades.filter(grade => {
    if (selectedSemester !== 'all' && grade.semester !== selectedSemester) return false;
    return true;
  });

  // Grouper par matière avec 3 notes max
  const subjectSummaries: SubjectSummary[] = Object.values(
    filteredGrades.reduce((acc, grade) => {
      if (!acc[grade.subject]) {
        acc[grade.subject] = {
          subject: grade.subject,
          subjectCode: grade.subjectCode,
          teacher: grade.teacher,
          grades: {},
          average: 0,
          coefficient: 0
        };
      }
      acc[grade.subject].grades[grade.type] = grade;
      return acc;
    }, {} as Record<string, SubjectSummary>)
  ).map(summary => {
    const gradesList = Object.values(summary.grades);
    const totalPoints = gradesList.reduce((sum, grade) => sum + (grade.grade * grade.coefficient), 0);
    const totalCoeff = gradesList.reduce((sum, grade) => sum + grade.coefficient, 0);
    return {
      ...summary,
      average: totalCoeff > 0 ? totalPoints / totalCoeff : 0,
      coefficient: totalCoeff
    };
  });

  const generalAverage = subjectSummaries.length > 0
    ? subjectSummaries.reduce((sum, subject) => sum + subject.average, 0) / subjectSummaries.length
    : 0;

  const uniqueSemesters = [...new Set(grades.map(g => g.semester))];

  const downloadTranscript = () => {
    console.log('Téléchargement du relevé de notes...');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mes Notes</h1>
          <p className="text-muted-foreground">
            Consultez vos résultats et votre progression académique
          </p>
        </div>
        <Button onClick={downloadTranscript} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Télécharger le relevé
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Moyenne générale</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getGradeColor(generalAverage, 20)}`}>
              {generalAverage.toFixed(2)}/20
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Matières</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjectSummaries.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notes totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredGrades.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtre */}
      <div className="flex gap-4">
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sélectionner un semestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les semestres</SelectItem>
            {uniqueSemesters.map((semester) => (
              <SelectItem key={semester} value={semester}>
                Semestre {semester}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tableau des notes pour ordinateur, cartes pour mobile */}
      {isMobile ? (
        <div className="space-y-4">
          {subjectSummaries.map((subject) => (
            <Card key={subject.subject}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-3">
                      {subject.subject}
                      <Badge variant="outline">{subject.subjectCode}</Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Prof. {subject.teacher}
                    </p>
                  </div>
                  <div className={`text-lg font-bold ${getGradeColor(subject.average, 20)}`}>
                    {subject.average.toFixed(2)}/20
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {subject.grades.devoir1 && (
                    <div className="flex justify-between">
                      <span>Devoir 1:</span>
                      <span className={`font-medium ${getGradeColor(subject.grades.devoir1.grade, 20)}`}>
                        {subject.grades.devoir1.grade}/20
                      </span>
                    </div>
                  )}
                  {subject.grades.devoir2 && (
                    <div className="flex justify-between">
                      <span>Devoir 2:</span>
                      <span className={`font-medium ${getGradeColor(subject.grades.devoir2.grade, 20)}`}>
                        {subject.grades.devoir2.grade}/20
                      </span>
                    </div>
                  )}
                  {subject.grades.examen && (
                    <div className="flex justify-between">
                      <span>Examen:</span>
                      <span className={`font-medium ${getGradeColor(subject.grades.examen.grade, 20)}`}>
                        {subject.grades.examen.grade}/20
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Relevé de notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Matière</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Enseignant</TableHead>
                  <TableHead className="text-center">Devoir 1</TableHead>
                  <TableHead className="text-center">Devoir 2</TableHead>
                  <TableHead className="text-center">Examen</TableHead>
                  <TableHead className="text-center">Moyenne</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjectSummaries.map((subject) => (
                  <TableRow key={subject.subject}>
                    <TableCell className="font-medium">{subject.subject}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{subject.subjectCode}</Badge>
                    </TableCell>
                    <TableCell>{subject.teacher}</TableCell>
                    <TableCell className="text-center">
                      {subject.grades.devoir1 ? (
                        <span className={`font-medium ${getGradeColor(subject.grades.devoir1.grade, 20)}`}>
                          {subject.grades.devoir1.grade}/20
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {subject.grades.devoir2 ? (
                        <span className={`font-medium ${getGradeColor(subject.grades.devoir2.grade, 20)}`}>
                          {subject.grades.devoir2.grade}/20
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {subject.grades.examen ? (
                        <span className={`font-medium ${getGradeColor(subject.grades.examen.grade, 20)}`}>
                          {subject.grades.examen.grade}/20
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`font-bold ${getGradeColor(subject.average, 20)}`}>
                        {subject.average.toFixed(2)}/20
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {filteredGrades.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center">
              <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Aucune note à afficher</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentGradesPage;
