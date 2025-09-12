import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DataTable } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface SubjectCoefficient {
  id: string;
  subject: string;
  coefficient: number;
  class: string;
}

interface StudentGrade {
  id: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  subject: string;
  class: string;
  controlType: 'classe' | 'principale' | 'rattrapage';
  grade: number;
  maxGrade: number;
  coefficient: number;
  date: string;
}

const mockCoefficients: SubjectCoefficient[] = [
  { id: '1', subject: 'Mathématiques', coefficient: 3, class: 'L1 Math-Info A' },
  { id: '2', subject: 'Informatique', coefficient: 2, class: 'L1 Math-Info A' },
  { id: '3', subject: 'Physique', coefficient: 2, class: 'L1 Math-Info A' },
];

const mockGrades: StudentGrade[] = [
  {
    id: '1',
    studentId: 'e1',
    studentName: 'Jean Dupont',
    studentCode: 'MAT001',
    subject: 'Mathématiques',
    class: 'L1 Math-Info A',
    controlType: 'classe',
    grade: 15,
    maxGrade: 20,
    coefficient: 3,
    date: '2024-01-15',
  },
];

export default function GradesManagementPage() {
  const { toast } = useToast();
  const [coefficients, setCoefficients] = useState<SubjectCoefficient[]>(mockCoefficients);
  const [grades, setGrades] = useState<StudentGrade[]>(mockGrades);
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [newCoefficient, setNewCoefficient] = useState({
    subject: '',
    coefficient: '',
    class: '',
  });
  const [newGrade, setNewGrade] = useState({
    studentName: '',
    studentCode: '',
    subject: '',
    class: '',
    controlType: 'classe' as 'classe' | 'principale' | 'rattrapage',
    grade: '',
    maxGrade: '20',
  });

  const filteredCoefficients = selectedClass === 'all' 
    ? coefficients 
    : coefficients.filter(c => c.class === selectedClass);

  const handleAddCoefficient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoefficient.subject || !newCoefficient.coefficient || !newCoefficient.class) {
      toast({
        title: "Erreur",
        description: "Tous les champs sont obligatoires.",
        variant: "destructive",
      });
      return;
    }

    const coefficient: SubjectCoefficient = {
      id: Math.random().toString(36).substr(2, 9),
      subject: newCoefficient.subject,
      coefficient: parseFloat(newCoefficient.coefficient),
      class: newCoefficient.class,
    };

    setCoefficients([...coefficients, coefficient]);
    setNewCoefficient({ subject: '', coefficient: '', class: '' });
    toast({
      title: "Coefficient ajouté",
      description: "Le coefficient a été ajouté avec succès.",
    });
  };

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGrade.studentName || !newGrade.studentCode || !newGrade.subject || !newGrade.grade) {
      toast({
        title: "Erreur",
        description: "Tous les champs sont obligatoires.",
        variant: "destructive",
      });
      return;
    }

    const coefficient = coefficients.find(c => c.subject === newGrade.subject && c.class === newGrade.class)?.coefficient || 1;

    const grade: StudentGrade = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: Math.random().toString(36).substr(2, 9),
      studentName: newGrade.studentName,
      studentCode: newGrade.studentCode,
      subject: newGrade.subject,
      class: newGrade.class,
      controlType: newGrade.controlType,
      grade: parseFloat(newGrade.grade),
      maxGrade: parseFloat(newGrade.maxGrade),
      coefficient,
      date: new Date().toISOString().split('T')[0],
    };

    setGrades([...grades, grade]);
    setNewGrade({
      studentName: '',
      studentCode: '',
      subject: '',
      class: '',
      controlType: 'classe',
      grade: '',
      maxGrade: '20',
    });
    toast({
      title: "Note ajoutée",
      description: "La note a été ajoutée avec succès.",
    });
  };

  const coefficientColumns = [
    {
      header: "Matière",
      accessorKey: "subject" as keyof SubjectCoefficient,
    },
    {
      header: "Classe",
      accessorKey: "class" as keyof SubjectCoefficient,
    },
    {
      header: "Coefficient",
      accessorKey: "coefficient" as keyof SubjectCoefficient,
    },
  ];

  const gradeColumns = [
    {
      header: "Étudiant",
      accessorKey: "studentName" as keyof StudentGrade,
    },
    {
      header: "Code",
      accessorKey: "studentCode" as keyof StudentGrade,
    },
    {
      header: "Matière",
      accessorKey: "subject" as keyof StudentGrade,
    },
    {
      header: "Type de contrôle",
      accessorKey: "controlType" as keyof StudentGrade,
      cell: (grade: StudentGrade) => (
        <Badge variant={grade.controlType === 'classe' ? 'default' : grade.controlType === 'principale' ? 'secondary' : 'outline'}>
          {grade.controlType === 'classe' ? 'Contrôle de classe' : 
           grade.controlType === 'principale' ? 'Session principale' : 
           'Session de rattrapage'}
        </Badge>
      ),
    },
    {
      header: "Note",
      accessorKey: "grade" as keyof StudentGrade,
      cell: (grade: StudentGrade) => `${grade.grade}/${grade.maxGrade}`,
    },
    {
      header: "Date",
      accessorKey: "date" as keyof StudentGrade,
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Gestion des Notes</h1>

      {/* Filtres */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-[300px]">
              <SelectValue placeholder="Sélectionner une classe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les classes</SelectItem>
              <SelectItem value="L1 Math-Info A">L1 Math-Info A</SelectItem>
              <SelectItem value="L2 Math-Info A">L2 Math-Info A</SelectItem>
              <SelectItem value="L3 Math-Info A">L3 Math-Info A</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Gestion des coefficients */}
      <Card>
        <CardHeader>
          <CardTitle>Coefficients des Matières</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddCoefficient} className="grid grid-cols-4 gap-4">
            <div>
              <Label htmlFor="subject">Matière</Label>
              <Input
                id="subject"
                value={newCoefficient.subject}
                onChange={(e) => setNewCoefficient({ ...newCoefficient, subject: e.target.value })}
                placeholder="Nom de la matière"
              />
            </div>
            <div>
              <Label htmlFor="class">Classe</Label>
              <Select value={newCoefficient.class} onValueChange={(value) => setNewCoefficient({ ...newCoefficient, class: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L1 Math-Info A">L1 Math-Info A</SelectItem>
                  <SelectItem value="L2 Math-Info A">L2 Math-Info A</SelectItem>
                  <SelectItem value="L3 Math-Info A">L3 Math-Info A</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="coefficient">Coefficient</Label>
              <Input
                id="coefficient"
                type="number"
                step="0.1"
                value={newCoefficient.coefficient}
                onChange={(e) => setNewCoefficient({ ...newCoefficient, coefficient: e.target.value })}
                placeholder="Coefficient"
              />
            </div>
            <div className="flex items-end">
              <Button type="submit">Ajouter</Button>
            </div>
          </form>

          <DataTable
            data={filteredCoefficients}
            columns={coefficientColumns}
            searchable
          />
        </CardContent>
      </Card>

      {/* Gestion des notes */}
      <Card>
        <CardHeader>
          <CardTitle>Saisie des Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddGrade} className="grid grid-cols-4 gap-4">
            <div>
              <Label htmlFor="studentName">Nom de l'étudiant</Label>
              <Input
                id="studentName"
                value={newGrade.studentName}
                onChange={(e) => setNewGrade({ ...newGrade, studentName: e.target.value })}
                placeholder="Nom complet"
              />
            </div>
            <div>
              <Label htmlFor="studentCode">Code étudiant</Label>
              <Input
                id="studentCode"
                value={newGrade.studentCode}
                onChange={(e) => setNewGrade({ ...newGrade, studentCode: e.target.value })}
                placeholder="Code matricule"
              />
            </div>
            <div>
              <Label htmlFor="gradeSubject">Matière</Label>
              <Select value={newGrade.subject} onValueChange={(value) => setNewGrade({ ...newGrade, subject: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une matière" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathématiques">Mathématiques</SelectItem>
                  <SelectItem value="Informatique">Informatique</SelectItem>
                  <SelectItem value="Physique">Physique</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="gradeClass">Classe</Label>
              <Select value={newGrade.class} onValueChange={(value) => setNewGrade({ ...newGrade, class: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L1 Math-Info A">L1 Math-Info A</SelectItem>
                  <SelectItem value="L2 Math-Info A">L2 Math-Info A</SelectItem>
                  <SelectItem value="L3 Math-Info A">L3 Math-Info A</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="controlType">Type de contrôle</Label>
              <Select value={newGrade.controlType} onValueChange={(value: 'classe' | 'principale' | 'rattrapage') => setNewGrade({ ...newGrade, controlType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="classe">Contrôle de classe</SelectItem>
                  <SelectItem value="principale">Session principale</SelectItem>
                  <SelectItem value="rattrapage">Session de rattrapage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="grade">Note</Label>
              <Input
                id="grade"
                type="number"
                step="0.1"
                value={newGrade.grade}
                onChange={(e) => setNewGrade({ ...newGrade, grade: e.target.value })}
                placeholder="Note obtenue"
              />
            </div>
            <div>
              <Label htmlFor="maxGrade">Note maximale</Label>
              <Input
                id="maxGrade"
                type="number"
                value={newGrade.maxGrade}
                onChange={(e) => setNewGrade({ ...newGrade, maxGrade: e.target.value })}
                placeholder="Note max"
              />
            </div>
            <div className="flex items-end">
              <Button type="submit">Ajouter la note</Button>
            </div>
          </form>

          <DataTable
            data={grades}
            columns={gradeColumns}
            searchable
          />
        </CardContent>
      </Card>
    </div>
  );
}