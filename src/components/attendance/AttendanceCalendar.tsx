import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { format, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Users,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { AttendanceSession } from '@/types';

interface CalendarEvent extends AttendanceSession {
  attendanceRate: number;
  studentsCount: number;
}

const AttendanceCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedTeacher, setSelectedTeacher] = useState<string>('all');

  const [events] = useState<CalendarEvent[]>([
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
      attendanceRate: 87.5,
      studentsCount: 32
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
      attendanceRate: 92.9,
      studentsCount: 28
    },
    {
      id: '3',
      date: '2024-01-16',
      startTime: '14:00',
      endTime: '16:00',
      subject: 'Base de Données',
      teacher: 'Dr. Ahmed Benali',
      class: 'L3 Informatique',
      classId: 'l3-info',
      attendances: [],
      isCompleted: false,
      createdAt: '2024-01-16T12:00:00Z',
      updatedAt: '2024-01-16T12:00:00Z',
      attendanceRate: 0,
      studentsCount: 25
    },
    {
      id: '4',
      date: '2024-01-17',
      startTime: '09:00',
      endTime: '11:00',
      subject: 'Algorithmes',
      teacher: 'Dr. Martin Dubois',
      class: 'L2 Informatique',
      classId: 'l2-info',
      attendances: [],
      isCompleted: true,
      createdAt: '2024-01-17T07:00:00Z',
      updatedAt: '2024-01-17T11:30:00Z',
      attendanceRate: 78.6,
      studentsCount: 28
    }
  ]);

  const filteredEvents = events.filter(event => {
    if (selectedClass !== 'all' && event.classId !== selectedClass) return false;
    if (selectedTeacher !== 'all' && !event.teacher.toLowerCase().includes(selectedTeacher.toLowerCase())) return false;
    return true;
  });

  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter(event => 
      isSameDay(new Date(event.date), date)
    );
  };

  const getStatusColor = (event: CalendarEvent) => {
    if (!event.isCompleted) return 'border-muted bg-muted/10';
    if (event.attendanceRate >= 85) return 'border-primary bg-primary/10';
    if (event.attendanceRate >= 75) return 'border-accent bg-accent/10';
    return 'border-destructive bg-destructive/10';
  };

  const getStatusIcon = (event: CalendarEvent) => {
    if (!event.isCompleted) return <Clock className="h-4 w-4 text-muted-foreground" />;
    if (event.attendanceRate >= 85) return <CheckCircle className="h-4 w-4 text-primary" />;
    if (event.attendanceRate >= 75) return <AlertCircle className="h-4 w-4 text-accent" />;
    return <XCircle className="h-4 w-4 text-destructive" />;
  };

  const renderDayEvents = (date: Date) => {
    const dayEvents = getEventsForDate(date);
    if (dayEvents.length === 0) return null;

    return (
      <div className="mt-1 space-y-1">
        {dayEvents.slice(0, 2).map(event => (
          <div
            key={event.id}
            className={`text-xs p-1 rounded ${getStatusColor(event)} border`}
          >
            <div className="font-medium truncate">{event.subject}</div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {event.startTime}
            </div>
          </div>
        ))}
        {dayEvents.length > 2 && (
          <div className="text-xs text-muted-foreground">
            +{dayEvents.length - 2} autres
          </div>
        )}
      </div>
    );
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  return (
    <div className="space-y-6">
      {/* Contrôles et filtres */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              Vue Calendrier
            </CardTitle>
            <div className="flex gap-2">
              <Select value={viewMode} onValueChange={(value: 'month' | 'week' | 'day') => setViewMode(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">Mois</SelectItem>
                  <SelectItem value="week">Semaine</SelectItem>
                  <SelectItem value="day">Jour</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrer par classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  <SelectItem value="l1-info">L1 Informatique</SelectItem>
                  <SelectItem value="l2-info">L2 Informatique</SelectItem>
                  <SelectItem value="l3-info">L3 Informatique</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrer par enseignant" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les enseignants</SelectItem>
                  <SelectItem value="dubois">Dr. Martin Dubois</SelectItem>
                  <SelectItem value="laurent">Pr. Sophie Laurent</SelectItem>
                  <SelectItem value="benali">Dr. Ahmed Benali</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendrier */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {format(selectedDate, 'MMMM yyyy', { locale: fr })}
              </h3>
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDate(new Date())}
                >
                  Aujourd'hui
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              locale={fr}
              className="w-full"
              components={{
                Day: ({ date, ...props }) => (
                  <div className="relative w-full h-20">
                    <button
                      {...props}
                      className={`w-full h-full p-1 text-left hover:bg-accent/20 rounded-md border-0 ${
                        isSameDay(date, selectedDate) ? 'bg-primary text-primary-foreground' : ''
                      }`}
                    >
                      <div className="font-medium">{date.getDate()}</div>
                      {renderDayEvents(date)}
                    </button>
                  </div>
                )
              }}
            />
          </CardContent>
        </Card>

        {/* Détails du jour sélectionné */}
        <Card>
          <CardHeader>
            <CardTitle>
              {format(selectedDate, 'dd MMMM yyyy', { locale: fr })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateEvents.length > 0 ? (
              <div className="space-y-4">
                {selectedDateEvents.map(event => (
                  <Dialog key={event.id}>
                    <DialogTrigger asChild>
                      <Card className={`cursor-pointer hover:shadow-md transition-shadow ${getStatusColor(event)}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {getStatusIcon(event)}
                              <h4 className="font-semibold">{event.subject}</h4>
                            </div>
                            {event.isCompleted && (
                              <Badge variant={event.attendanceRate >= 85 ? "default" : event.attendanceRate >= 75 ? "secondary" : "destructive"}>
                                {event.attendanceRate}%
                              </Badge>
                            )}
                          </div>
                          
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {event.startTime} - {event.endTime}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              {event.class}
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              {event.teacher}
                            </div>
                          </div>
                          
                          {!event.isCompleted && (
                            <div className="mt-2">
                              <Badge variant="outline">À venir</Badge>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{event.subject}</DialogTitle>
                        <DialogDescription>
                          {event.class} - {format(new Date(event.date), 'dd MMMM yyyy', { locale: fr })}
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Horaires</Label>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4" />
                              {event.startTime} - {event.endTime}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Enseignant</Label>
                            <div className="flex items-center gap-2 text-sm">
                              <User className="h-4 w-4" />
                              {event.teacher}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Classe</Label>
                            <div className="flex items-center gap-2 text-sm">
                              <Users className="h-4 w-4" />
                              {event.class} ({event.studentsCount} étudiants)
                            </div>
                          </div>
                          
                          {event.isCompleted && (
                            <div className="space-y-2">
                              <Label className="text-sm font-medium">Taux de présence</Label>
                              <Badge variant={event.attendanceRate >= 85 ? "default" : event.attendanceRate >= 75 ? "secondary" : "destructive"}>
                                {event.attendanceRate}%
                              </Badge>
                            </div>
                          )}
                        </div>
                        
                        {event.isCompleted && (
                          <div className="pt-4 border-t">
                            <div className="grid gap-2 md:grid-cols-3 text-center">
                              <div>
                                <div className="text-2xl font-bold text-primary">
                                  {Math.round((event.attendanceRate / 100) * event.studentsCount)}
                                </div>
                                <div className="text-sm text-muted-foreground">Présents</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-destructive">
                                  {Math.round(((100 - event.attendanceRate) / 100) * event.studentsCount)}
                                </div>
                                <div className="text-sm text-muted-foreground">Absents</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-accent">
                                  {Math.round(0.1 * event.studentsCount)}
                                </div>
                                <div className="text-sm text-muted-foreground">Retards</div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aucune séance prévue ce jour</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Légende */}
      <Card>
        <CardHeader>
          <CardTitle>Légende</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-primary bg-primary/10 border"></div>
              <span className="text-sm">Excellent (&ge; 85%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-accent bg-accent/10 border"></div>
              <span className="text-sm">Correct (75-84%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-destructive bg-destructive/10 border"></div>
              <span className="text-sm">Préoccupant (&lt; 75%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-muted bg-muted/10 border"></div>
              <span className="text-sm">À venir</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceCalendar;