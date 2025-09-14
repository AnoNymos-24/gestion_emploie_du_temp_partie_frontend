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
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  CalendarIcon,
  Eye,
  Filter,
  Search,
  Edit,
  History,
  CheckCircle,
  XCircle,
  Clock,
  Save,
  UserCheck
} from 'lucide-react';
import { AttendanceSession, Attendance } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface SessionRecord extends AttendanceSession {
  studentsPresent: number;
  studentsAbsent: number;
  studentsLate: number;
  attendanceRate: number;
}

const AttendanceSessionView: React.FC = () => {
  const { toast } = useToast();
  const [sessions] = useState<SessionRecord[]>([
    {
      id: '1',
      date: '2024-01-15',
      startTime: '08:00',
      endTime: '10:00',
      subject: 'Mathématiques',
      teacher: 'Dr. Martin Dubois',
      class: 'L1 Informatique',
      classId: 'l1-info',
      attendances: [],
      isCompleted: true,
      createdAt: '2024-01-15T06:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      studentsPresent: 28,
      studentsAbsent: 3,
      studentsLate: 1,
      attendanceRate: 87.5
    },
    {
      id: '2',
      date: '2024-01-15',
      startTime: '10:30',
      endTime: '12:30',
      subject: 'Programmation Web',
      teacher: 'Pr. Sophie Laurent',
      class: 'L2 Informatique',
      classId: 'l2-info',
      attendances: [],
      isCompleted: true,
      createdAt: '2024-01-15T08:00:00Z',
      updatedAt: '2024-01-15T13:00:00Z',
      studentsPresent: 26,
      studentsAbsent: 1,
      studentsLate: 1,
      attendanceRate: 92.9
    },
    {
      id: '3',
      date: '2024-01-15',
      startTime: '14:00',
      endTime: '16:00',
      subject: 'Base de Données',
      teacher: 'Dr. Ahmed Benali',
      class: 'L3 Informatique',
      classId: 'l3-info',
      attendances: [],
      isCompleted: false,
      createdAt: '2024-01-15T12:00:00Z',
      updatedAt: '2024-01-15T12:00:00Z',
      studentsPresent: 0,
      studentsAbsent: 0,
      studentsLate: 0,
      attendanceRate: 0
    }
  ]);

  const [filters, setFilters] = useState({
    dateFrom: undefined as Date | undefined,
    dateTo: undefined as Date | undefined,
    class: 'all',
    subject: 'all',
    teacher: 'all',
    status: 'all'
  });

  const [selectedSession, setSelectedSession] = useState<SessionRecord | null>(null);
  const [sessionStudents] = useState([
    {
      id: 'ETU001',
      name: 'Jean Dupont',
      matricule: 'L1-2024-001',
      avatar: '/placeholder.svg',
      status: 'present' as const,
      originalStatus: 'present' as const,
      isJustified: false,
      justificationReason: '',
      modifiedBy: null,
      modifiedAt: null
    },
    {
      id: 'ETU002',
      name: 'Marie Martin',
      matricule: 'L1-2024-002',
      avatar: '/placeholder.svg',
      status: 'absent' as const,
      originalStatus: 'absent' as const,
      isJustified: false,
      justificationReason: '',
      modifiedBy: null,
      modifiedAt: null
    },
    {
      id: 'ETU003',
      name: 'Pierre Dubois',
      matricule: 'L1-2024-003',
      avatar: '/placeholder.svg',
      status: 'late' as const,
      originalStatus: 'late' as const,
      isJustified: true,
      justificationReason: 'Retard transport en commun',
      modifiedBy: 'Admin',
      modifiedAt: '2024-01-15T10:15:00Z'
    }
  ]);

  const [modifications, setModifications] = useState<Record<string, {
    status: 'present' | 'absent' | 'late';
    isJustified: boolean;
    reason: string;
  }>>({});

  const getStatusColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'default';
      case 'absent': return 'destructive';
      case 'late': return 'secondary';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return <CheckCircle className="h-4 w-4" />;
      case 'absent': return <XCircle className="h-4 w-4" />;
      case 'late': return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'Présent';
      case 'absent': return 'Absent';
      case 'late': return 'Retard';
    }
  };

  const handleStatusChange = (studentId: string, newStatus: 'present' | 'absent' | 'late') => {
    setModifications(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status: newStatus
      }
    }));
  };

  const handleJustificationChange = (studentId: string, isJustified: boolean, reason: string) => {
    setModifications(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        isJustified,
        reason
      }
    }));
  };

  const saveModifications = () => {
    console.log('Modifications à sauvegarder:', modifications);
    toast({
      title: "Modifications sauvegardées",
      description: "Les changements de statut ont été enregistrés avec succès.",
    });
    setModifications({});
  };

  const sessionColumns = [
    {
      header: 'Date/Heure',
      accessorKey: 'date' as keyof SessionRecord,
      cell: (session: SessionRecord) => (
        <div>
          <div className="font-medium">
            {format(new Date(session.date), 'dd/MM/yyyy', { locale: fr })}
          </div>
          <div className="text-sm text-muted-foreground">
            {session.startTime} - {session.endTime}
          </div>
        </div>
      )
    },
    {
      header: 'Matière',
      accessorKey: 'subject' as keyof SessionRecord,
      cell: (session: SessionRecord) => (
        <div>
          <div className="font-medium">{session.subject}</div>
          <div className="text-sm text-muted-foreground">{session.teacher}</div>
        </div>
      )
    },
    {
      header: 'Classe',
      accessorKey: 'class' as keyof SessionRecord,
    },
    {
      header: 'Présences',
      accessorKey: 'attendanceRate' as keyof SessionRecord,
      cell: (session: SessionRecord) => (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant={session.attendanceRate >= 85 ? "default" : session.attendanceRate >= 75 ? "secondary" : "destructive"}>
              {session.attendanceRate}%
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground">
            {session.studentsPresent}P • {session.studentsAbsent}A • {session.studentsLate}R
          </div>
        </div>
      )
    },
    {
      header: 'Statut',
      accessorKey: 'isCompleted' as keyof SessionRecord,
      cell: (session: SessionRecord) => (
        <Badge variant={session.isCompleted ? "default" : "outline"}>
          {session.isCompleted ? 'Terminée' : 'En cours'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof SessionRecord,
      cell: (session: SessionRecord) => (
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSelectedSession(session)}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Feuille de Présence</DialogTitle>
                <DialogDescription>
                  {session.subject} - {session.class} - {format(new Date(session.date), 'dd/MM/yyyy', { locale: fr })}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-muted-foreground">Présents</div>
                      <div className="text-2xl font-bold text-primary">{session.studentsPresent}</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-muted-foreground">Absents</div>
                      <div className="text-2xl font-bold text-destructive">{session.studentsAbsent}</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-muted-foreground">Retards</div>
                      <div className="text-2xl font-bold text-accent">{session.studentsLate}</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-3">
                  {sessionStudents.map(student => {
                    const currentStatus = modifications[student.id]?.status || student.status;
                    const isModified = modifications[student.id] && 
                      (modifications[student.id].status !== student.originalStatus ||
                       modifications[student.id].isJustified !== student.isJustified);
                    
                    return (
                      <Card key={student.id} className={isModified ? "border-accent" : ""}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <img 
                                src={student.avatar} 
                                alt={student.name} 
                                className="w-10 h-10 rounded-full bg-muted"
                              />
                              <div>
                                <div className="font-medium">{student.name}</div>
                                <div className="text-sm text-muted-foreground">{student.matricule}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <Select
                                value={currentStatus}
                                onValueChange={(value: 'present' | 'absent' | 'late') => 
                                  handleStatusChange(student.id, value)
                                }
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="present">
                                    <div className="flex items-center gap-2">
                                      <CheckCircle className="h-4 w-4 text-primary" />
                                      Présent
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="absent">
                                    <div className="flex items-center gap-2">
                                      <XCircle className="h-4 w-4 text-destructive" />
                                      Absent
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="late">
                                    <div className="flex items-center gap-2">
                                      <Clock className="h-4 w-4 text-accent" />
                                      Retard
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              
                              {(currentStatus === 'absent' || currentStatus === 'late') && (
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant={modifications[student.id]?.isJustified ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => {
                                      const currentJustified = modifications[student.id]?.isJustified || false;
                                      handleJustificationChange(student.id, !currentJustified, 
                                        modifications[student.id]?.reason || '');
                                    }}
                                  >
                                    Justifié
                                  </Button>
                                </div>
                              )}
                              
                              {isModified && (
                                <Badge variant="outline" className="text-accent border-accent">
                                  Modifié
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          {(modifications[student.id]?.isJustified || student.isJustified) && (
                            <div className="mt-3 pt-3 border-t">
                              <Label htmlFor={`reason-${student.id}`} className="text-sm">
                                Motif de justification
                              </Label>
                              <Textarea
                                id={`reason-${student.id}`}
                                placeholder="Saisir le motif..."
                                value={modifications[student.id]?.reason || student.justificationReason}
                                onChange={(e) => handleJustificationChange(
                                  student.id, 
                                  modifications[student.id]?.isJustified || student.isJustified, 
                                  e.target.value
                                )}
                                className="mt-1"
                              />
                            </div>
                          )}
                          
                          {student.modifiedBy && (
                            <div className="mt-2 text-xs text-muted-foreground">
                              Modifié par {student.modifiedBy} le {format(new Date(student.modifiedAt!), 'dd/MM/yyyy à HH:mm')}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedSession(null)}>
                  Fermer
                </Button>
                {Object.keys(modifications).length > 0 && (
                  <Button onClick={saveModifications}>
                    <Save className="h-4 w-4 mr-2" />
                    Sauvegarder les modifications
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline" size="sm">
            <History className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Filtres */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtres de Recherche
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-6">
            <div className="md:col-span-2 space-y-2">
              <Label>Période</Label>
              <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !filters.dateFrom && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.dateFrom ? format(filters.dateFrom, "dd/MM/yyyy") : "Du"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.dateFrom}
                      onSelect={(date) => setFilters(prev => ({...prev, dateFrom: date}))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !filters.dateTo && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.dateTo ? format(filters.dateTo, "dd/MM/yyyy") : "Au"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.dateTo}
                      onSelect={(date) => setFilters(prev => ({...prev, dateTo: date}))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Classe</Label>
              <Select value={filters.class} onValueChange={(value) => setFilters(prev => ({...prev, class: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  <SelectItem value="l1-info">L1 Informatique</SelectItem>
                  <SelectItem value="l2-info">L2 Informatique</SelectItem>
                  <SelectItem value="l3-info">L3 Informatique</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Matière</Label>
              <Select value={filters.subject} onValueChange={(value) => setFilters(prev => ({...prev, subject: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les matières</SelectItem>
                  <SelectItem value="math">Mathématiques</SelectItem>
                  <SelectItem value="prog">Programmation Web</SelectItem>
                  <SelectItem value="bd">Base de Données</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Enseignant</Label>
              <Select value={filters.teacher} onValueChange={(value) => setFilters(prev => ({...prev, teacher: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les enseignants</SelectItem>
                  <SelectItem value="dubois">Dr. Martin Dubois</SelectItem>
                  <SelectItem value="laurent">Pr. Sophie Laurent</SelectItem>
                  <SelectItem value="benali">Dr. Ahmed Benali</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Statut</Label>
              <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({...prev, status: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="completed">Terminées</SelectItem>
                  <SelectItem value="ongoing">En cours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des séances */}
      <Card>
        <CardHeader>
          <CardTitle>Séances de Cours</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            columns={sessionColumns} 
            data={sessions}
            searchable
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceSessionView;