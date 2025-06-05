
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GraduationCap, TrendingUp, TrendingDown, Award, Download } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Grade {
  id: string;
  subject: string;
  subjectCode: string;
  type: 'exam' | 'homework' | 'td' | 'tp' | 'continuous';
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
  average: number;
  coefficient: number;
  grades: Grade[];
}

const mockGrades: Grade[] = [
  {
    id: '1',
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    type: 'exam',
    title: 'Examen final - Analyse',
    grade: 16,
    maxGrade: 20,
    coefficient: 3,
    date: '2024-05-20T10:00:00Z',
    teacher: 'Prof. Diallo',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '2',
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    type: 'homework',
    title: 'Devoir sur les intégrales',
    grade: 14,
    maxGrade: 20,
    coefficient: 2,
    date: '2024-05-15T14:00:00Z',
    teacher: 'Prof. Diallo',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '3',
    subject: 'Physique',
    subjectCode: 'PHYS201',
    type: 'tp',
    title: 'TP Optique',
    grade: 18,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-05-18T08:00:00Z',
    teacher: 'Prof. Keita',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '4',
    subject: 'Chimie',
    subjectCode: 'CHEM201',
    type: 'exam',
    title: 'Partiel - Chimie Organique',
    grade: 12,
    maxGrade: 20,
    coefficient: 2,
    date: '2024-05-12T10:00:00Z',
    teacher: 'Prof. Coulibaly',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '5',
    subject: 'Informatique',
    subjectCode: 'INFO201',
    type: 'td',
    title: 'TD Programmation Java',
    grade: 17,
    maxGrade: 20,
    coefficient: 1,
    date: '2024-05-10T16:00:00Z',
    teacher: 'Prof. Traore',
    semester: 'S2',
    year: '2024'
  }
];

const StudentGradesPage: React.FC = () => {
  const [grades] = useState<Grade[]>(mockGrades);
  const [selectedSemester, setSelectedSemester] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  const getGradeColor = (grade: number, maxGrade: number) => {
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGradeBadgeVariant = (grade: number, maxGrade: number) => {
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return 'default';
    if (percentage >= 60) return 'secondary';
    if (percentage >= 40) return 'outline';
    return 'destructive';
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'exam':
        return 'Examen';
      case 'homework':
        return 'Devoir';
      case 'td':
        return 'TD';
      case 'tp':
        return 'TP';
      case 'continuous':
        return 'Contrôle continu';
      default:
        return type;
    }
  };

  // Filtrer les notes
  const filteredGrades = grades.filter(grade => {
    if (selectedSemester !== 'all' && grade.semester !== selectedSemester) return false;
    if (selectedSubject !== 'all' && grade.subject !== selectedSubject) return false;
    return true;
  });

  // Calculer les moyennes par matière
  const subjectSummaries: SubjectSummary[] = Object.values(
    filteredGrades.reduce((acc, grade) => {
      if (!acc[grade.subject]) {
        acc[grade.subject] = {
          subject: grade.subject,
          subjectCode: grade.subjectCode,
          average: 0,
          coefficient: 0,
          grades: []
        };
      }
      acc[grade.subject].grades.push(grade);
      return acc;
    }, {} as Record<string, SubjectSummary>)
  ).map(summary => {
    const totalPoints = summary.grades.reduce((sum, grade) => sum + (grade.grade * grade.coefficient), 0);
    const totalCoeff = summary.grades.reduce((sum, grade) => sum + grade.coefficient, 0);
    return {
      ...summary,
      average: totalCoeff > 0 ? totalPoints / totalCoeff : 0,
      coefficient: totalCoeff
    };
  });

  // Calculer la moyenne générale
  const generalAverage = subjectSummaries.length > 0
    ? subjectSummaries.reduce((sum, subject) => sum + subject.average, 0) / subjectSummaries.length
    : 0;

  const uniqueSemesters = [...new Set(grades.map(g => g.semester))];
  const uniqueSubjects = [...new Set(grades.map(g => g.subject))];

  const downloadTranscript = () => {
    console.log('Téléchargement du relevé de notes...');
    // Simulation du téléchargement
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

      {/* Statistiques générales */}
      <div className="grid gap-4 md:grid-cols-4">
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
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjectSummaries.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notes totales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredGrades.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meilleure note</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {Math.max(...filteredGrades.map(g => g.grade))}/20
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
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

        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sélectionner une matière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les matières</SelectItem>
            {uniqueSubjects.map((subject) => (
              <SelectItem key={subject} value={subject}>
                {subject}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Relevé de notes par matière */}
      <div className="space-y-6">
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
                    Moyenne: <span className={`font-bold ${getGradeColor(subject.average, 20)}`}>
                      {subject.average.toFixed(2)}/20
                    </span>
                  </p>
                </div>
                <Badge variant={getGradeBadgeVariant(subject.average, 20)}>
                  {subject.average.toFixed(1)}/20
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {subject.grades.map((grade) => (
                  <div key={grade.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-medium">{grade.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {getTypeLabel(grade.type)}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          Coeff. {grade.coefficient}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{format(new Date(grade.date), 'PPP', { locale: fr })}</span>
                        <span>Prof. {grade.teacher}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getGradeColor(grade.grade, grade.maxGrade)}`}>
                        {grade.grade}/{grade.maxGrade}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {((grade.grade / grade.maxGrade) * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredGrades.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center">
              <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Aucune note à afficher pour cette sélection</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentGradesPage;
