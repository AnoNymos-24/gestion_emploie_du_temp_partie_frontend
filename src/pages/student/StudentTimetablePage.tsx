
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ChevronLeft, ChevronRight } from 'lucide-react';

const StudentTimetablePage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(0);
  
  const daysOfWeek = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  
  const scheduleByDay = {
    0: [ // Lundi
      { time: '08:00 - 10:00', subject: 'Algorithmique', teacher: 'Dr. Diallo', room: 'Salle 101', type: 'CM' },
      { time: '10:00 - 12:00', subject: 'Bases de données', teacher: 'Prof. Sow', room: 'Salle 102', type: 'CM' },
      { time: '14:00 - 16:00', subject: 'Anglais', teacher: 'Mme. Camara', room: 'Salle 103', type: 'TD' },
    ],
    1: [ // Mardi
      { time: '08:00 - 10:00', subject: 'Mathématiques', teacher: 'Dr. Bah', room: 'Salle 201', type: 'CM' },
      { time: '14:00 - 18:00', subject: 'Projet informatique', teacher: 'Prof. Diallo', room: 'Labo 1', type: 'TP' },
    ],
    2: [ // Mercredi
      { time: '10:00 - 12:00', subject: 'Réseaux', teacher: 'Dr. Barry', room: 'Salle 301', type: 'CM' },
      { time: '14:00 - 16:00', subject: 'Systèmes d\'exploitation', teacher: 'Prof. Bangoura', room: 'Salle 302', type: 'CM' },
    ],
    3: [ // Jeudi
      { time: '08:00 - 12:00', subject: 'Travaux pratiques BD', teacher: 'Prof. Sow', room: 'Labo 2', type: 'TP' },
    ],
    4: [ // Vendredi
      { time: '10:00 - 12:00', subject: 'Économie', teacher: 'Dr. Sylla', room: 'Salle 401', type: 'CM' },
      { time: '14:00 - 16:00', subject: 'Gestion de projet', teacher: 'Mme. Keita', room: 'Salle 402', type: 'TD' },
    ]
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CM': return 'bg-blue-100 text-blue-800';
      case 'TD': return 'bg-green-100 text-green-800';
      case 'TP': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const currentDayCourses = scheduleByDay[selectedDay as keyof typeof scheduleByDay] || [];

  return (
    <div className="space-y-4 p-4 max-w-md mx-auto md:max-w-full">
      <div className="text-center md:text-left">
        <h1 className="text-xl font-bold">Emploi du Temps</h1>
        <p className="text-sm text-muted-foreground">Licence 2 - Informatique</p>
      </div>

      {/* Sélecteur de jour pour mobile */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
              disabled={selectedDay === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <div className="text-center">
              <h2 className="font-semibold">{daysOfWeek[selectedDay]}</h2>
              <p className="text-xs text-muted-foreground">
                {currentDayCourses.length} cours
              </p>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setSelectedDay(Math.min(4, selectedDay + 1))}
              disabled={selectedDay === 4}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          {currentDayCourses.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Aucun cours ce jour</p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentDayCourses.map((course, index) => (
                <div key={index} className="border rounded-lg p-3 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-sm">{course.subject}</h3>
                      <Badge className={`text-xs ${getTypeColor(course.type)}`}>
                        {course.type}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm font-medium">
                        <Clock className="h-3 w-3 mr-1" />
                        {course.time}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {course.teacher}
                    </div>
                    <div className="text-right">
                      {course.room}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation rapide des jours */}
      <div className="flex justify-center gap-1">
        {daysOfWeek.map((day, index) => (
          <Button
            key={day}
            variant={selectedDay === index ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedDay(index)}
            className="text-xs px-2 h-8"
          >
            {day.slice(0, 3)}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetablePage;
