import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/ui/data-table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  CalendarIcon,
  Download,
  FileText,
  Filter,
  Search,
  UserCheck,
  Users,
  GraduationCap,
  Eye,
  Printer
} from 'lucide-react';
import { AttendanceReport } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface StudentAttendanceReport {
  studentId: string;
  studentName: string;
  matricule: string;
  class: string;
  totalSessions: number;
  presentSessions: number;
  absentSessions: number;
  lateSessions: number;
  attendanceRate: number;
  isEligibleForExam: boolean;
  lastAbsenceDate?: string;
}

interface ClassAttendanceReport {
  classId: string;
  className: string;
  totalStudents: number;
  averageAttendanceRate: number;
  studentsAbove75: number;
  studentsBelow50: number;
  totalSessions: number;
}

const AttendanceReports: React.FC = () => {
  const { toast } = useToast();
  const [reportType, setReportType] = useState<'student' | 'class' | 'exam_eligibility'>('student');
  const [filters, setFilters] = useState({
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    classId: 'all',
    studentSearch: ''
  });

  const [studentReports] = useState<StudentAttendanceReport[]>([
    {
      studentId: 'ETU001',
      studentName: 'Jean Dupont',
      matricule: 'L1-2024-001',
      class: 'L1 Informatique',
      totalSessions: 45,
      presentSessions: 39,
      absentSessions: 4,
      lateSessions: 2,
      attendanceRate: 86.7,
      isEligibleForExam: true
    },
    {
      studentId: 'ETU002',
      studentName: 'Marie Martin',
      matricule: 'L1-2024-002',
      class: 'L1 Informatique',
      totalSessions: 45,
      presentSessions: 33,
      absentSessions: 9,
      lateSessions: 3,
      attendanceRate: 73.3,
      isEligibleForExam: false,
      lastAbsenceDate: '2024-01-14'
    },
    {
      studentId: 'ETU003',
      studentName: 'Pierre Dubois',
      matricule: 'L1-2024-003',
      class: 'L1 Informatique',
      totalSessions: 45,
      presentSessions: 41,
      absentSessions: 2,
      lateSessions: 2,
      attendanceRate: 91.1,
      isEligibleForExam: true
    },
    {
      studentId: 'ETU004',
      studentName: 'Sophie Laurent',
      matricule: 'L2-2024-001',
      class: 'L2 Informatique',
      totalSessions: 42,
      presentSessions: 19,
      absentSessions: 20,
      lateSessions: 3,
      attendanceRate: 45.2,
      isEligibleForExam: false,
      lastAbsenceDate: '2024-01-15'
    }
  ]);

  const [classReports] = useState<ClassAttendanceReport[]>([
    {
      classId: 'l1-info',
      className: 'L1 Informatique',
      totalStudents: 32,
      averageAttendanceRate: 83.7,
      studentsAbove75: 26,
      studentsBelow50: 2,
      totalSessions: 45
    },
    {
      classId: 'l2-info',
      className: 'L2 Informatique',
      totalStudents: 28,
      averageAttendanceRate: 78.5,
      studentsAbove75: 21,
      studentsBelow50: 4,
      totalSessions: 42
    },
    {
      classId: 'l3-info',
      className: 'L3 Informatique',
      totalStudents: 25,
      averageAttendanceRate: 85.2,
      studentsAbove75: 23,
      studentsBelow50: 1,
      totalSessions: 38
    }
  ]);

  const filteredStudentReports = studentReports.filter(report => {
    if (filters.classId !== 'all' && !report.class.toLowerCase().includes(filters.classId)) return false;
    if (filters.studentSearch && !report.studentName.toLowerCase().includes(filters.studentSearch.toLowerCase()) && 
        !report.matricule.toLowerCase().includes(filters.studentSearch.toLowerCase())) return false;
    return true;
  });

  const eligibleStudents = filteredStudentReports.filter(student => student.isEligibleForExam);
  const ineligibleStudents = filteredStudentReports.filter(student => !student.isEligibleForExam);

  const generateReport = (type: 'pdf' | 'csv') => {
    console.log(`Génération du rapport ${type} pour ${reportType}`);
    toast({
      title: "Rapport généré",
      description: `Le rapport ${type.toUpperCase()} a été généré avec succès.`,
    });
  };

  const studentColumns = [
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof StudentAttendanceReport,
      cell: (report: StudentAttendanceReport) => (
        <div>
          <div className="font-medium">{report.studentName}</div>
          <div className="text-sm text-muted-foreground">{report.matricule}</div>
        </div>
      )
    },
    {
      header: 'Classe',
      accessorKey: 'class' as keyof StudentAttendanceReport,
    },
    {
      header: 'Présences',
      accessorKey: 'attendanceRate' as keyof StudentAttendanceReport,
      cell: (report: StudentAttendanceReport) => (
        <div>
          <Badge variant={report.attendanceRate >= 75 ? "default" : "destructive"}>
            {report.attendanceRate}%
          </Badge>
          <div className="text-sm text-muted-foreground mt-1">
            {report.presentSessions}P • {report.absentSessions}A • {report.lateSessions}R
          </div>
        </div>
      )
    },
    {
      header: 'Admissibilité Examen',
      accessorKey: 'isEligibleForExam' as keyof StudentAttendanceReport,
      cell: (report: StudentAttendanceReport) => (
        <Badge variant={report.isEligibleForExam ? "default" : "destructive"}>
          {report.isEligibleForExam ? 'Admissible' : 'Non admissible'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'studentId' as keyof StudentAttendanceReport,
      cell: (report: StudentAttendanceReport) => (
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Relevé de Présence Individuel</DialogTitle>
                <DialogDescription>
                  {report.studentName} - {report.matricule}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* En-tête avec logo et infos établissement */}
                <div className="text-center border-b pb-4">
                  <div className="text-lg font-bold">Institut Supérieur d'Informatique</div>
                  <div className="text-sm text-muted-foreground">Excellence et Innovation Technologique</div>
                </div>
                
                {/* Informations étudiant */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label className="font-semibold">Informations Étudiant</Label>
                    <div className="mt-2 space-y-1 text-sm">
                      <div><strong>Nom:</strong> {report.studentName}</div>
                      <div><strong>Matricule:</strong> {report.matricule}</div>
                      <div><strong>Classe:</strong> {report.class}</div>
                      <div><strong>Cycle:</strong> Licence</div>
                      <div><strong>Niveau:</strong> 1ère année</div>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="font-semibold">Période d'Évaluation</Label>
                    <div className="mt-2 space-y-1 text-sm">
                      <div><strong>Du:</strong> 01/09/2024</div>
                      <div><strong>Au:</strong> 15/01/2025</div>
                      <div><strong>Semestre:</strong> 1</div>
                      <div><strong>Année Universitaire:</strong> 2024-2025</div>
                    </div>
                  </div>
                </div>
                
                {/* Statistiques de présence */}
                <div>
                  <Label className="font-semibold">Relevé des Contrôles de Présence</Label>
                  <div className="mt-4">
                    <table className="w-full border-collapse border border-border">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border border-border p-2 text-left">Type de Contrôle</th>
                          <th className="border border-border p-2 text-center">Présent</th>
                          <th className="border border-border p-2 text-center">Absent</th>
                          <th className="border border-border p-2 text-center">Retard</th>
                          <th className="border border-border p-2 text-center">Total</th>
                          <th className="border border-border p-2 text-center">Taux</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-border p-2">Contrôle de Classe</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.presentSessions * 0.6)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.absentSessions * 0.6)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.lateSessions * 0.6)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.totalSessions * 0.6)}</td>
                          <td className="border border-border p-2 text-center font-medium">{report.attendanceRate}%</td>
                        </tr>
                        <tr>
                          <td className="border border-border p-2">Session Principale</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.presentSessions * 0.3)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.absentSessions * 0.3)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.lateSessions * 0.3)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.totalSessions * 0.3)}</td>
                          <td className="border border-border p-2 text-center font-medium">{(report.attendanceRate + 2).toFixed(1)}%</td>
                        </tr>
                        <tr>
                          <td className="border border-border p-2">Session de Rattrapage</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.presentSessions * 0.1)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.absentSessions * 0.1)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.lateSessions * 0.1)}</td>
                          <td className="border border-border p-2 text-center">{Math.floor(report.totalSessions * 0.1)}</td>
                          <td className="border border-border p-2 text-center font-medium">{(report.attendanceRate - 5).toFixed(1)}%</td>
                        </tr>
                        <tr className="bg-muted font-semibold">
                          <td className="border border-border p-2">TOTAL GÉNÉRAL</td>
                          <td className="border border-border p-2 text-center">{report.presentSessions}</td>
                          <td className="border border-border p-2 text-center">{report.absentSessions}</td>
                          <td className="border border-border p-2 text-center">{report.lateSessions}</td>
                          <td className="border border-border p-2 text-center">{report.totalSessions}</td>
                          <td className="border border-border p-2 text-center text-lg">{report.attendanceRate}%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                
                {/* Observations */}
                <div>
                  <Label className="font-semibold">Observations</Label>
                  <div className="mt-2 p-3 bg-muted rounded">
                    {report.isEligibleForExam ? (
                      <div className="text-primary font-medium">
                        ✓ Étudiant admissible aux examens (taux de présence &ge; 75%)
                      </div>
                    ) : (
                      <div className="text-destructive font-medium">
                        ✗ Étudiant non admissible aux examens (taux de présence &lt; 75%)
                        {report.lastAbsenceDate && (
                          <div className="text-sm mt-1">
                            Dernière absence: {format(new Date(report.lastAbsenceDate), 'dd/MM/yyyy')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Signature */}
                <div className="flex justify-between items-end pt-4 border-t">
                  <div>
                    <div className="text-sm text-muted-foreground">Généré le:</div>
                    <div className="text-sm">{format(new Date(), 'dd/MM/yyyy à HH:mm')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-8">Le Responsable des Études</div>
                    <div className="text-sm border-t border-foreground/20 pt-1">Signature et Cachet</div>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => generateReport('pdf')}>
                  <Printer className="h-4 w-4 mr-2" />
                  Imprimer
                </Button>
                <Button onClick={() => generateReport('pdf')}>
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger PDF
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline" size="sm" onClick={() => generateReport('pdf')}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const classColumns = [
    {
      header: 'Classe',
      accessorKey: 'className' as keyof ClassAttendanceReport,
    },
    {
      header: 'Étudiants',
      accessorKey: 'totalStudents' as keyof ClassAttendanceReport,
    },
    {
      header: 'Taux Moyen',
      accessorKey: 'averageAttendanceRate' as keyof ClassAttendanceReport,
      cell: (report: ClassAttendanceReport) => (
        <Badge variant={report.averageAttendanceRate >= 85 ? "default" : report.averageAttendanceRate >= 75 ? "secondary" : "destructive"}>
          {report.averageAttendanceRate}%
        </Badge>
      )
    },
    {
      header: 'Étudiants > 75%',
      accessorKey: 'studentsAbove75' as keyof ClassAttendanceReport,
      cell: (report: ClassAttendanceReport) => (
        <div className="text-primary font-medium">
          {report.studentsAbove75} / {report.totalStudents}
        </div>
      )
    },
    {
      header: 'Étudiants < 50%',
      accessorKey: 'studentsBelow50' as keyof ClassAttendanceReport,
      cell: (report: ClassAttendanceReport) => (
        <div className="text-destructive font-medium">
          {report.studentsBelow50} / {report.totalStudents}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Sélection du type de rapport */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Rapports et Exports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <Button 
              variant={reportType === 'student' ? 'default' : 'outline'}
              onClick={() => setReportType('student')}
            >
              <UserCheck className="h-4 w-4 mr-2" />
              Par Étudiant
            </Button>
            <Button 
              variant={reportType === 'class' ? 'default' : 'outline'}
              onClick={() => setReportType('class')}
            >
              <Users className="h-4 w-4 mr-2" />
              Par Classe
            </Button>
            <Button 
              variant={reportType === 'exam_eligibility' ? 'default' : 'outline'}
              onClick={() => setReportType('exam_eligibility')}
            >
              <GraduationCap className="h-4 w-4 mr-2" />
              Admissibilité Examens
            </Button>
          </div>
          
          {/* Filtres */}
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label>Date de début</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !filters.startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.startDate ? format(filters.startDate, "dd/MM/yyyy") : "Sélectionner"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={filters.startDate}
                    onSelect={(date) => setFilters(prev => ({...prev, startDate: date}))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label>Date de fin</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !filters.endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.endDate ? format(filters.endDate, "dd/MM/yyyy") : "Sélectionner"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={filters.endDate}
                    onSelect={(date) => setFilters(prev => ({...prev, endDate: date}))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label>Classe</Label>
              <Select value={filters.classId} onValueChange={(value) => setFilters(prev => ({...prev, classId: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  <SelectItem value="l1">L1 Informatique</SelectItem>
                  <SelectItem value="l2">L2 Informatique</SelectItem>
                  <SelectItem value="l3">L3 Informatique</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {reportType === 'student' && (
              <div className="space-y-2">
                <Label>Rechercher étudiant</Label>
                <Input
                  placeholder="Nom ou matricule..."
                  value={filters.studentSearch}
                  onChange={(e) => setFilters(prev => ({...prev, studentSearch: e.target.value}))}
                />
              </div>
            )}
          </div>
          
          <div className="flex gap-2 mt-4">
            <Button onClick={() => generateReport('pdf')}>
              <Download className="h-4 w-4 mr-2" />
              Exporter PDF
            </Button>
            <Button variant="outline" onClick={() => generateReport('csv')}>
              <Download className="h-4 w-4 mr-2" />
              Exporter CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Résultats */}
      {reportType === 'student' && (
        <Card>
          <CardHeader>
            <CardTitle>Rapports Individuels</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable 
              columns={studentColumns} 
              data={filteredStudentReports}
              searchable
            />
          </CardContent>
        </Card>
      )}

      {reportType === 'class' && (
        <Card>
          <CardHeader>
            <CardTitle>Rapports par Classe</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable 
              columns={classColumns} 
              data={classReports}
              searchable
            />
          </CardContent>
        </Card>
      )}

      {reportType === 'exam_eligibility' && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Étudiants Admissibles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">{eligibleStudents.length}</div>
                <div className="text-sm text-muted-foreground mb-4">
                  Taux de présence ≥ 75%
                </div>
                <DataTable 
                  columns={studentColumns} 
                  data={eligibleStudents}
                  searchable
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Étudiants Non Admissibles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-destructive mb-2">{ineligibleStudents.length}</div>
                <div className="text-sm text-muted-foreground mb-4">
                  Taux de présence &lt; 75%
                </div>
                <DataTable 
                  columns={studentColumns} 
                  data={ineligibleStudents}
                  searchable
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceReports;