
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Bell, 
  BookOpen, 
  GraduationCap, 
  CreditCard, 
  Calendar,
  User,
  Clock
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const StudentDashboardPage: React.FC = () => {
  // Données mockées
  const student = {
    name: 'Moussa Keïta',
    avatar: '/student-avatar.jpg',
    classe: 'Licence 2',
    filiere: 'Informatique',
    averageGrade: 15.7,
    attendance: 92,
    paymentProgress: 67,
    nextPaymentDate: '15/06/2025'
  };

  const todayCourses = [
    { subject: 'Algorithmes', time: '10:00', teacher: 'Dr. Diallo', room: 'Salle 101' },
    { subject: 'Bases de données', time: '14:00', teacher: 'Prof. Sow', room: 'Salle 102' },
  ];

  const quickNotifications = [
    { title: 'Nouvelle note', message: 'Mathématiques: 16/20', time: '2h' },
    { title: 'Rappel paiement', message: '2ème tranche due', time: '1j' },
  ];

  return (
    <div className="space-y-4 p-4 max-w-md mx-auto md:max-w-full">
      {/* Header simplifié */}
      <div className="text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
          <Avatar className="h-12 w-12">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-lg font-bold">{student.name}</h1>
            <p className="text-sm text-muted-foreground">{student.classe} - {student.filiere}</p>
          </div>
        </div>
      </div>

      {/* Stats compactes */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-xs text-muted-foreground">Moyenne</p>
                <p className="text-lg font-bold">{student.averageGrade}/20</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-xs text-muted-foreground">Présence</p>
                <p className="text-lg font-bold">{student.attendance}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Paiement */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Frais de scolarité
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Payé</span>
              <span className="font-medium">{student.paymentProgress}%</span>
            </div>
            <Progress value={student.paymentProgress} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Prochaine échéance: {student.nextPaymentDate}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cours du jour */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Cours aujourd'hui
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayCourses.map((course, index) => (
              <div key={index} className="flex justify-between items-center p-2 bg-blue-50 rounded">
                <div>
                  <p className="font-medium text-sm">{course.subject}</p>
                  <p className="text-xs text-muted-foreground">{course.teacher}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{course.time}</p>
                  <p className="text-xs text-muted-foreground">{course.room}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications rapides */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {quickNotifications.map((notif, index) => (
              <div key={index} className="flex justify-between items-start p-2 border rounded">
                <div>
                  <p className="font-medium text-sm">{notif.title}</p>
                  <p className="text-xs text-muted-foreground">{notif.message}</p>
                </div>
                <span className="text-xs text-muted-foreground">{notif.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions rapides */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <Button variant="outline" className="h-12">
          <BookOpen className="h-4 w-4 mr-2" />
          Mes cours
        </Button>
        <Button variant="outline" className="h-12">
          <User className="h-4 w-4 mr-2" />
          Mon profil
        </Button>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
