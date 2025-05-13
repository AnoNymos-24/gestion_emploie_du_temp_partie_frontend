
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, User } from 'lucide-react';

const StudentTimetablePage: React.FC = () => {
  const daysOfWeek = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const timeSlots = ['08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00', '14:00 - 16:00', '16:00 - 18:00'];
  
  // Données mockées des cours
  const courses = [
    { id: 1, day: 'Lundi', time: '08:00 - 10:00', subject: 'Algorithmique', teacher: 'Dr. Diallo', room: 'Salle 101', type: 'CM' },
    { id: 2, day: 'Lundi', time: '10:00 - 12:00', subject: 'Bases de données', teacher: 'Prof. Sow', room: 'Salle 102', type: 'CM' },
    { id: 3, day: 'Lundi', time: '14:00 - 16:00', subject: 'Anglais', teacher: 'Mme. Camara', room: 'Salle 103', type: 'TD' },
    { id: 4, day: 'Mardi', time: '08:00 - 10:00', subject: 'Mathématiques', teacher: 'Dr. Bah', room: 'Salle 201', type: 'CM' },
    { id: 5, day: 'Mardi', time: '14:00 - 18:00', subject: 'Projet informatique', teacher: 'Prof. Diallo', room: 'Labo 1', type: 'TP' },
    { id: 6, day: 'Mercredi', time: '10:00 - 12:00', subject: 'Réseaux', teacher: 'Dr. Barry', room: 'Salle 301', type: 'CM' },
    { id: 7, day: 'Mercredi', time: '14:00 - 16:00', subject: 'Systèmes d\'exploitation', teacher: 'Prof. Bangoura', room: 'Salle 302', type: 'CM' },
    { id: 8, day: 'Jeudi', time: '08:00 - 12:00', subject: 'Travaux pratiques BD', teacher: 'Prof. Sow', room: 'Labo 2', type: 'TP' },
    { id: 9, day: 'Vendredi', time: '10:00 - 12:00', subject: 'Économie', teacher: 'Dr. Sylla', room: 'Salle 401', type: 'CM' },
    { id: 10, day: 'Vendredi', time: '14:00 - 16:00', subject: 'Gestion de projet', teacher: 'Mme. Keita', room: 'Salle 402', type: 'TD' },
  ];

  const getCourseByDayAndTime = (day: string, time: string) => {
    return courses.find(course => course.day === day && course.time === time);
  };

  const getTimeSlotStyle = (course: any) => {
    if (!course) return 'bg-gray-50';
    switch (course.type) {
      case 'CM': return 'bg-blue-50 border-l-4 border-blue-500';
      case 'TD': return 'bg-green-50 border-l-4 border-green-500';
      case 'TP': return 'bg-orange-50 border-l-4 border-orange-500';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <div>
        <h1 className="text-3xl font-bold">Emploi du Temps</h1>
        <p className="text-muted-foreground">Consultez vos cours programmés pour la semaine</p>
      </div>
      
      <Tabs defaultValue="grid">
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="grid">Vue grille</TabsTrigger>
            <TabsTrigger value="list">Vue liste</TabsTrigger>
          </TabsList>
          
          <div className="text-sm text-muted-foreground">
            <span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-1"></span> CM
            <span className="inline-block w-3 h-3 rounded-full bg-green-500 mx-1 ml-3"></span> TD
            <span className="inline-block w-3 h-3 rounded-full bg-orange-500 mx-1 ml-3"></span> TP
          </div>
        </div>
        
        <TabsContent value="grid" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Semaine du 13 mai 2025</CardTitle>
              <CardDescription>Licence 2 - Informatique, Semestre 2</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="border bg-gray-50 p-2 text-left text-sm"></th>
                      {daysOfWeek.map(day => (
                        <th key={day} className="border bg-gray-50 p-2 text-center min-w-[150px]">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map(timeSlot => (
                      <tr key={timeSlot}>
                        <td className="border bg-gray-50 p-2 text-sm font-medium">
                          {timeSlot}
                        </td>
                        {daysOfWeek.map(day => {
                          const course = getCourseByDayAndTime(day, timeSlot);
                          return (
                            <td 
                              key={`${day}-${timeSlot}`} 
                              className={`border p-2 text-sm ${getTimeSlotStyle(course)}`}
                            >
                              {course ? (
                                <div className="space-y-1">
                                  <div className="font-medium">{course.subject}</div>
                                  <div className="text-xs text-muted-foreground flex items-center">
                                    <User className="h-3 w-3 mr-1" /> {course.teacher}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {course.room}
                                  </div>
                                </div>
                              ) : null}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="list" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Tous les cours</CardTitle>
              <CardDescription>Liste complète de vos cours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {daysOfWeek.map(day => {
                  const dayCourses = courses.filter(course => course.day === day);
                  if (dayCourses.length === 0) return null;
                  
                  return (
                    <div key={day} className="space-y-2">
                      <h3 className="font-semibold text-lg">{day}</h3>
                      <div className="grid gap-2">
                        {dayCourses.map(course => (
                          <div 
                            key={course.id} 
                            className={`p-3 rounded-lg ${getTimeSlotStyle(course)}`}
                          >
                            <div className="flex justify-between flex-wrap">
                              <div className="font-medium">{course.subject}</div>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Clock className="h-3 w-3 mr-1" /> {course.time}
                              </div>
                            </div>
                            <div className="flex justify-between text-sm text-muted-foreground mt-1">
                              <div className="flex items-center">
                                <User className="h-3 w-3 mr-1" /> {course.teacher}
                              </div>
                              <div>{course.room}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentTimetablePage;
