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
import { DataTable } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Download, Eye } from "lucide-react";

interface StudentRecord {
  id: string;
  studentName: string;
  studentCode: string;
  class: string;
  filiere: string;
  cycle: string;
  niveau: number;
  status: 'active' | 'blocked' | 'unpaid';
  grades: {
    subject: string;
    coefficient: number;
    controleClasse?: number;
    sessionPrincipale?: number;
    sessionRattrapage?: number;
  }[];
}

const mockStudentRecords: StudentRecord[] = [
  {
    id: '1',
    studentName: 'Jean Dupont',
    studentCode: 'MAT001',
    class: 'L1 Math-Info A',
    filiere: 'Mathématiques et Informatique',
    cycle: 'Licence',
    niveau: 1,
    status: 'active',
    grades: [
      {
        subject: 'Mathématiques',
        coefficient: 3,
        controleClasse: 15,
        sessionPrincipale: 16,
      },
      {
        subject: 'Informatique',
        coefficient: 2,
        controleClasse: 14,
        sessionPrincipale: 15,
        sessionRattrapage: 12,
      },
      {
        subject: 'Physique',
        coefficient: 2,
        controleClasse: 13,
        sessionPrincipale: 14,
      },
    ],
  },
  {
    id: '2',
    studentName: 'Marie Martin',
    studentCode: 'MAT002',
    class: 'L1 Math-Info A',
    filiere: 'Mathématiques et Informatique',
    cycle: 'Licence',
    niveau: 1,
    status: 'unpaid',
    grades: [
      {
        subject: 'Mathématiques',
        coefficient: 3,
        controleClasse: 12,
        sessionPrincipale: 13,
      },
    ],
  },
  {
    id: '3',
    studentName: 'Paul Bernard',
    studentCode: 'MAT003',
    class: 'L1 Math-Info A',
    filiere: 'Mathématiques et Informatique',
    cycle: 'Licence',
    niveau: 1,
    status: 'blocked',
    grades: [],
  },
];

export default function GradeReportsPage() {
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredStudents = mockStudentRecords.filter(student => {
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    const matchesSearch = student.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.studentCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const handleViewReport = (student: StudentRecord) => {
    if (student.status === 'blocked' || student.status === 'unpaid') {
      return;
    }
    setSelectedStudent(student);
    setDialogOpen(true);
  };

  const handleDownloadPDF = (student: StudentRecord) => {
    if (student.status === 'blocked' || student.status === 'unpaid') {
      return;
    }
    // Logic for PDF download would go here
    console.log('Downloading PDF for', student.studentName);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Actif</Badge>;
      case 'blocked':
        return <Badge variant="destructive">Bloqué</Badge>;
      case 'unpaid':
        return <Badge variant="secondary">Frais impayés</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  const canAccess = (status: string) => status === 'active';

  const calculateAverage = (grades: StudentRecord['grades']) => {
    if (grades.length === 0) return 0;
    
    let totalPoints = 0;
    let totalCoefficients = 0;
    
    grades.forEach(grade => {
      const bestGrade = Math.max(
        grade.controleClasse || 0,
        grade.sessionPrincipale || 0,
        grade.sessionRattrapage || 0
      );
      totalPoints += bestGrade * grade.coefficient;
      totalCoefficients += grade.coefficient;
    });
    
    return totalCoefficients > 0 ? (totalPoints / totalCoefficients).toFixed(2) : '0.00';
  };

  const columns = [
    {
      header: "Étudiant",
      accessorKey: "studentName" as keyof StudentRecord,
      cell: (student: StudentRecord) => (
        <div>
          <div className="font-medium">{student.studentName}</div>
          <div className="text-sm text-muted-foreground">{student.studentCode}</div>
        </div>
      ),
    },
    {
      header: "Classe",
      accessorKey: "class" as keyof StudentRecord,
    },
    {
      header: "Statut",
      accessorKey: "status" as keyof StudentRecord,
      cell: (student: StudentRecord) => getStatusBadge(student.status),
    },
    {
      header: "Moyenne",
      accessorKey: "grades" as keyof StudentRecord,
      cell: (student: StudentRecord) => calculateAverage(student.grades),
    },
    {
      header: "Actions",
      accessorKey: "id" as keyof StudentRecord,
      cell: (student: StudentRecord) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleViewReport(student)}
            disabled={!canAccess(student.status)}
          >
            <Eye className="h-4 w-4 mr-1" />
            Voir relevé
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleDownloadPDF(student)}
            disabled={!canAccess(student.status)}
          >
            <Download className="h-4 w-4 mr-1" />
            PDF
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Relevé des Notes</h1>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-[300px]">
              <SelectValue placeholder="Filtrer par classe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les classes</SelectItem>
              <SelectItem value="L1 Math-Info A">L1 Math-Info A</SelectItem>
              <SelectItem value="L2 Math-Info A">L2 Math-Info A</SelectItem>
              <SelectItem value="L3 Math-Info A">L3 Math-Info A</SelectItem>
            </SelectContent>
          </Select>
          
          <Input
            placeholder="Rechercher par nom ou code étudiant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
        </CardContent>
      </Card>

      {/* Liste des étudiants */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Étudiants</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredStudents}
            columns={columns}
            searchable={false}
          />
        </CardContent>
      </Card>

      {/* Modal du relevé de notes */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Relevé de Notes</DialogTitle>
          </DialogHeader>
          
          {selectedStudent && (
            <div className="space-y-6">
              {/* En-tête du relevé */}
              <div className="text-center border-b pb-4">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <img src="/placeholder.svg" alt="Logo" className="h-16 w-16" />
                  <div>
                    <h2 className="text-xl font-bold">École Supérieure de Technologie</h2>
                    <p className="text-sm text-muted-foreground">Excellence et Innovation</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold">RELEVÉ DE NOTES</h3>
              </div>

              {/* Informations de l'étudiant */}
              <div className="grid grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg">
                <div>
                  <p><strong>Nom et Prénom:</strong> {selectedStudent.studentName}</p>
                  <p><strong>Matricule:</strong> {selectedStudent.studentCode}</p>
                  <p><strong>Classe:</strong> {selectedStudent.class}</p>
                </div>
                <div>
                  <p><strong>Filière:</strong> {selectedStudent.filiere}</p>
                  <p><strong>Cycle:</strong> {selectedStudent.cycle}</p>
                  <p><strong>Niveau:</strong> {selectedStudent.niveau}</p>
                </div>
              </div>

              {/* Tableau des notes */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-2 text-left">Matière</th>
                      <th className="border border-border p-2 text-center">Coefficient</th>
                      <th className="border border-border p-2 text-center">Contrôle de Classe</th>
                      <th className="border border-border p-2 text-center">Session Principale</th>
                      <th className="border border-border p-2 text-center">Session de Rattrapage</th>
                      <th className="border border-border p-2 text-center">Meilleure Note</th>
                      <th className="border border-border p-2 text-center">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedStudent.grades.map((grade, index) => {
                      const bestGrade = Math.max(
                        grade.controleClasse || 0,
                        grade.sessionPrincipale || 0,
                        grade.sessionRattrapage || 0
                      );
                      const points = bestGrade * grade.coefficient;
                      
                      return (
                        <tr key={index}>
                          <td className="border border-border p-2">{grade.subject}</td>
                          <td className="border border-border p-2 text-center">{grade.coefficient}</td>
                          <td className="border border-border p-2 text-center">
                            {grade.controleClasse ? `${grade.controleClasse}/20` : '-'}
                          </td>
                          <td className="border border-border p-2 text-center">
                            {grade.sessionPrincipale ? `${grade.sessionPrincipale}/20` : '-'}
                          </td>
                          <td className="border border-border p-2 text-center">
                            {grade.sessionRattrapage ? `${grade.sessionRattrapage}/20` : '-'}
                          </td>
                          <td className="border border-border p-2 text-center font-medium">
                            {bestGrade}/20
                          </td>
                          <td className="border border-border p-2 text-center">
                            {points.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="bg-muted font-medium">
                      <td className="border border-border p-2" colSpan={5}>
                        <strong>Moyenne Générale</strong>
                      </td>
                      <td className="border border-border p-2 text-center" colSpan={2}>
                        <strong>{calculateAverage(selectedStudent.grades)}/20</strong>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Pied de page */}
              <div className="text-center text-sm text-muted-foreground border-t pt-4">
                <p>Document généré le {new Date().toLocaleDateString('fr-FR')}</p>
                <p>École Supérieure de Technologie - Service de la Scolarité</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}