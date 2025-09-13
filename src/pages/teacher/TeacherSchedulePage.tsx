
import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TeacherSchedule } from '@/types';

const mockSchedule: TeacherSchedule[] = [
  {
    id: '1',
    day: 'Lundi',
    time: '08:00',
    startTime: '08:00',
    endTime: '10:00',
    subject: 'Mathématiques',
    class: 'L2 Mathématiques',
    classId: 'l2-math',
    className: 'L2 Mathématiques',
    room: 'Amphi A',
    teacherId: 'teacher-1'
  },
  {
    id: '2',
    day: 'Lundi',
    time: '14:00',
    startTime: '14:00',
    endTime: '16:00',
    subject: 'Informatique',
    class: 'L3 Informatique',
    classId: 'l3-info',
    className: 'L3 Informatique',
    room: 'Salle Info 1',
    teacherId: 'teacher-1'
  },
  {
    id: '3',
    day: 'Mardi',
    time: '10:00',
    startTime: '10:00',
    endTime: '12:00',
    subject: 'Physique',
    class: 'L1 Physique',
    classId: 'l1-physics',
    className: 'L1 Physique',
    room: 'Amphi B',
    teacherId: 'teacher-1'
  }
];

const TeacherSchedulePage: React.FC = () => {
  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  const timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  const getScheduleForDayAndTime = (day: string, time: string) => {
    return mockSchedule.find(s => s.day === day && s.startTime === time);
  };

  const getSubjectColor = (subject: string) => {
    switch (subject) {
      case 'Mathématiques': return 'bg-blue-500';
      case 'Informatique': return 'bg-green-500';
      case 'Physique': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mon Emploi du Temps</h1>
        <p className="text-gray-600">
          Consultez votre planning hebdomadaire
        </p>
      </div>

      {/* Vue grille emploi du temps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Emploi du temps de la semaine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-3 bg-gray-50 text-left min-w-20">Horaire</th>
                  {days.map(day => (
                    <th key={day} className="border p-3 bg-gray-50 text-center min-w-32">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map(time => (
                  <tr key={time}>
                    <td className="border p-3 font-medium text-gray-700">
                      {time}
                    </td>
                    {days.map(day => {
                      const schedule = getScheduleForDayAndTime(day, time);
                      return (
                        <td key={`${day}-${time}`} className="border p-1 h-20 align-top">
                          {schedule && (
                            <div className={`p-2 rounded-lg text-white text-xs ${getSubjectColor(schedule.subject)} h-full`}>
                              <div className="font-medium">{schedule.subject}</div>
                              <div className="text-xs opacity-90">{schedule.className}</div>
                              <div className="text-xs opacity-75 flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3" />
                                {schedule.room}
                              </div>
                              <div className="text-xs opacity-75 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {schedule.startTime} - {schedule.endTime}
                              </div>
                            </div>
                          )}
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

      {/* Liste détaillée */}
      <Card>
        <CardHeader>
          <CardTitle>Planning détaillé</CardTitle>
          <CardDescription>
            Vue liste de tous vos cours de la semaine
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockSchedule.map((schedule) => (
              <div key={schedule.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg text-white ${getSubjectColor(schedule.subject)}`}>
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{schedule.subject}</h3>
                    <p className="text-gray-600">{schedule.className}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{schedule.day}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{schedule.startTime} - {schedule.endTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{schedule.room}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className={`${getSubjectColor(schedule.subject)} text-white border-none`}>
                  2h
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherSchedulePage;
