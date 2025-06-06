
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { UserCheck, Users, TrendingUp, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AttendanceRecord {
  id: string;
  studentName: string;
  studentId: string;
  class: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  subject: string;
}

interface ClassAttendance {
  class: string;
  totalStudents: number;
  presentStudents: number;
  absentStudents: number;
  lateStudents: number;
  attendanceRate: number;
}

const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    studentName: 'Jean Dupont',
    studentId: 'ETU001',
    class: 'L1 Informatique',
    date: '2024-01-15',
    status: 'present',
    subject: 'Mathématiques'
  },
  {
    id: '2',
    studentName: 'Marie Martin',
    studentId: 'ETU002',
    class: 'L1 Informatique',
    date: '2024-01-15',
    status: 'absent',
    subject: 'Mathématiques'
  },
  {
    id: '3',
    studentName: 'Pierre Dubois',
    studentId: 'ETU003',
    class: 'M1 Génie Logiciel',
    date: '2024-01-15',
    status: 'late',
    subject: 'Architecture'
  },
];

const mockClassAttendance: ClassAttendance[] = [
  {
    class: 'L1 Informatique',
    totalStudents: 25,
    presentStudents: 22,
    absentStudents: 2,
    lateStudents: 1,
    attendanceRate: 88
  },
  {
    class: 'L2 Informatique',
    totalStudents: 23,
    presentStudents: 21,
    absentStudents: 1,
    lateStudents: 1,
    attendanceRate: 91.3
  },
  {
    class: 'M1 Génie Logiciel',
    totalStudents: 18,
    presentStudents: 16,
    absentStudents: 1,
    lateStudents: 1,
    attendanceRate: 88.9
  }
];

const AttendancePage: React.FC = () => {
  const [attendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords);
  const [classAttendance] = useState<ClassAttendance[]>(mockClassAttendance);
  const [selectedView, setSelectedView] = useState<'global' | 'class' | 'student'>('global');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800';
      case 'absent': return 'bg-red-100 text-red-800';
      case 'late': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'present': return 'Présent';
      case 'absent': return 'Absent';
      case 'late': return 'Retard';
      default: return status;
    }
  };

  // Données pour le graphique global
  const globalAttendanceData = classAttendance.map(item => ({
    class: item.class,
    présents: item.presentStudents,
    absents: item.absentStudents,
    retards: item.lateStudents,
    taux: item.attendanceRate
  }));

  // Données pour le graphique en secteurs
  const pieData = [
    { name: 'Présents', value: classAttendance.reduce((sum, c) => sum + c.presentStudents, 0), color: '#10B981' },
    { name: 'Absents', value: classAttendance.reduce((sum, c) => sum + c.absentStudents, 0), color: '#EF4444' },
    { name: 'Retards', value: classAttendance.reduce((sum, c) => sum + c.lateStudents, 0), color: '#F59E0B' },
  ];

  const columns = [
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof AttendanceRecord,
      cell: (record: AttendanceRecord) => (
        <div>
          <div className="font-medium">{record.studentName}</div>
          <div className="text-sm text-muted-foreground">{record.studentId}</div>
        </div>
      )
    },
    {
      header: 'Classe',
      accessorKey: 'class' as keyof AttendanceRecord,
    },
    {
      header: 'Matière',
      accessorKey: 'subject' as keyof AttendanceRecord,
    },
    {
      header: 'Date',
      accessorKey: 'date' as keyof AttendanceRecord,
      cell: (record: AttendanceRecord) => 
        new Date(record.date).toLocaleDateString('fr-FR')
    },
    {
      header: 'Statut',
      accessorKey: 'status' as keyof AttendanceRecord,
      cell: (record: AttendanceRecord) => (
        <Badge className={getStatusColor(record.status)}>
          {getStatusLabel(record.status)}
        </Badge>
      )
    }
  ];

  const totalStudents = classAttendance.reduce((sum, c) => sum + c.totalStudents, 0);
  const totalPresent = classAttendance.reduce((sum, c) => sum + c.presentStudents, 0);
  const globalAttendanceRate = (totalPresent / totalStudents) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestion des Présences</h1>
        <p className="text-muted-foreground">
          Suivez les présences et analysez les statistiques d'assiduité
        </p>
      </div>

      {/* Statistiques globales */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Étudiants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-green-600" />
              Présents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalPresent}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Taux Global
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{globalAttendanceRate.toFixed(1)}%</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classAttendance.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Contrôles de vue */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Vue des présences</CardTitle>
            <div className="flex gap-2">
              <Select value={selectedView} onValueChange={(value: 'global' | 'class' | 'student') => setSelectedView(value)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Vue globale</SelectItem>
                  <SelectItem value="class">Par classe</SelectItem>
                  <SelectItem value="student">Par étudiant</SelectItem>
                </SelectContent>
              </Select>
              
              {selectedView === 'class' && (
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Sélectionner une classe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les classes</SelectItem>
                    {classAttendance.map(c => (
                      <SelectItem key={c.class} value={c.class}>{c.class}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              
              {selectedView === 'student' && (
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Sélectionner un étudiant" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les étudiants</SelectItem>
                    {[...new Set(attendanceRecords.map(r => r.studentName))].map(name => (
                      <SelectItem key={name} value={name}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Graphiques */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Présences par classe</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                présents: { label: "Présents", color: "#10B981" },
                absents: { label: "Absents", color: "#EF4444" },
                retards: { label: "Retards", color: "#F59E0B" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={globalAttendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="class" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="présents" fill="#10B981" />
                  <Bar dataKey="absents" fill="#EF4444" />
                  <Bar dataKey="retards" fill="#F59E0B" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition globale</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                présents: { label: "Présents", color: "#10B981" },
                absents: { label: "Absents", color: "#EF4444" },
                retards: { label: "Retards", color: "#F59E0B" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Liste des présences */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des présences</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            columns={columns} 
            data={attendanceRecords}
            searchable
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendancePage;
