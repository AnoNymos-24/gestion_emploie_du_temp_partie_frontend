
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Calendar, 
  Bell, 
  BookOpen, 
  GraduationCap, 
  CreditCard, 
  CalendarDays, 
  ChevronRight,
  UserCheck,
  FileText
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const StudentDashboardPage: React.FC = () => {
  // Données mockées
  const student = {
    name: 'Moussa Keïta',
    avatar: '/student-avatar.jpg',
    matricule: 'ETUD2023001',
    classe: 'Licence 2',
    filiere: 'Informatique',
    averageGrade: 15.7,
    attendance: 92,
    paymentProgress: 67, // pourcentage payé
    nextPaymentDate: '15/06/2025',
    email: 'moussa.keita@example.com',
    phone: '+221 76 123 45 67',
    address: 'Dakar, Sénégal'
  };

  const upcomingCourses = [
    { id: 1, subject: 'Algorithmes', teacher: 'Dr. Diallo', time: '10:00 - 12:00', day: 'Lundi' },
    { id: 2, subject: 'Bases de données', teacher: 'Prof. Sow', time: '14:00 - 16:00', day: 'Lundi' },
    { id: 3, subject: 'Réseaux', teacher: 'Dr. Camara', time: '08:00 - 10:00', day: 'Mardi' },
  ];

  const recentNotifications = [
    { id: 1, title: 'Nouvelle note disponible', message: 'Mathématiques: 16/20', time: 'Il y a 2h' },
    { id: 2, title: 'Rappel de paiement', message: '2ème tranche des frais de scolarité', time: 'Il y a 1j' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Examen d\'Algorithmes', date: '20/05/2025', location: 'Salle 101' },
    { id: 2, title: 'Tournoi sportif', date: '25/05/2025', location: 'Terrain de sport' },
  ];

  const subjects = [
    { name: 'Algorithmes', grade: 17 },
    { name: 'Mathématiques', grade: 16 },
    { name: 'Bases de données', grade: 14 },
    { name: 'Réseaux', grade: 15 },
  ];

  return (
    <div className="space-y-4 pb-6">
      {/* En-tête avec profil simplifié */}
      <Card className="border-0 shadow-none bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-16 w-16 border-2 border-white">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback className="bg-blue-200 text-blue-700">MK</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{student.name}</h2>
              <p className="text-sm opacity-90">{student.classe} - {student.filiere}</p>
              <p className="text-sm opacity-90">Matricule: {student.matricule}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Statistiques principales */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="border shadow-sm">
          <CardContent className="p-3">
            <div className="flex flex-col items-center">
              <div className="p-2 bg-blue-100 rounded-full mb-1">
                <GraduationCap className="h-5 w-5 text-blue-700" />
              </div>
              <p className="text-lg font-bold text-center">{student.averageGrade}</p>
              <p className="text-xs text-center text-muted-foreground">Moyenne</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border shadow-sm">
          <CardContent className="p-3">
            <div className="flex flex-col items-center">
              <div className="p-2 bg-green-100 rounded-full mb-1">
                <UserCheck className="h-5 w-5 text-green-700" />
              </div>
              <p className="text-lg font-bold text-center">{student.attendance}%</p>
              <p className="text-xs text-center text-muted-foreground">Présence</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border shadow-sm">
          <CardContent className="p-3">
            <div className="flex flex-col items-center">
              <div className="p-2 bg-orange-100 rounded-full mb-1">
                <CreditCard className="h-5 w-5 text-orange-700" />
              </div>
              <p className="text-lg font-bold text-center">{student.paymentProgress}%</p>
              <p className="text-xs text-center text-muted-foreground">Payé</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Onglets pour l'information principale */}
      <Tabs defaultValue="calendar" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="calendar">
            <Calendar className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only sm:ml-2 sm:text-xs">Cours</span>
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only sm:ml-2 sm:text-xs">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="results">
            <FileText className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only sm:ml-2 sm:text-xs">Résultats</span>
          </TabsTrigger>
          <TabsTrigger value="payments">
            <CreditCard className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only sm:ml-2 sm:text-xs">Paiements</span>
          </TabsTrigger>
        </TabsList>
        
        {/* Onglet Emploi du temps */}
        <TabsContent value="calendar" className="mt-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Prochains cours</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {upcomingCourses.map(course => (
                  <div key={course.id} className="flex justify-between items-center p-3 hover:bg-blue-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <CalendarDays className="h-4 w-4 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{course.subject}</h4>
                        <p className="text-xs text-muted-foreground">{course.teacher}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{course.time}</p>
                      <p className="text-xs text-muted-foreground">{course.day}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center">
                <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
                  Voir l'emploi du temps complet
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Onglet Notifications */}
        <TabsContent value="notifications" className="mt-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Notifications récentes</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {recentNotifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className="flex items-start gap-3 p-3 hover:bg-blue-50"
                  >
                    <div className="bg-blue-100 rounded-full p-1 mt-1">
                      <Bell className="h-4 w-4 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{notification.title}</h4>
                      <p className="text-xs text-muted-foreground">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                  </div>
                ))}
              </div>
              <div className="p-3 text-center">
                <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
                  Toutes les notifications
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Événements à venir</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {upcomingEvents.map(event => (
                  <div 
                    key={event.id} 
                    className="flex items-start gap-3 p-3 hover:bg-blue-50"
                  >
                    <div className="bg-orange-100 rounded-full p-1 mt-1">
                      <CalendarDays className="h-4 w-4 text-orange-700" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      <p className="text-xs text-muted-foreground">{event.location}</p>
                      <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                  </div>
                ))}
              </div>
              <div className="p-3 text-center">
                <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
                  Tous les événements
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Onglet Résultats */}
        <TabsContent value="results" className="mt-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Résultats académiques</CardTitle>
              <CardDescription className="text-xs">Performance par matière</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {subjects.map(subject => (
                  <div key={subject.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-sm">{subject.name}</span>
                      <span className="font-medium text-sm">{subject.grade}/20</span>
                    </div>
                    <Progress value={subject.grade * 5} className="h-2" />
                  </div>
                ))}
                <div className="mt-2 flex justify-between items-center">
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Semestre 1</Badge>
                  <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
                    Voir tous les résultats
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Onglet Paiements */}
        <TabsContent value="payments" className="mt-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Paiements des frais de scolarité</CardTitle>
              <CardDescription className="text-xs">État d'avancement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center my-2">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#eee"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                      strokeDasharray={`${student.paymentProgress}, 100`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="50%" stopColor="#facc15" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">{student.paymentProgress}%</span>
                    <span className="text-xs text-muted-foreground">payé</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mt-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">1ère tranche</span>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                    Payé - 15/01/2025
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm">2ème tranche</span>
                  </div>
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs">
                    En attente - 15/06/2025
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm">3ème tranche</span>
                  </div>
                  <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 text-xs">
                    À venir - 15/09/2025
                  </Badge>
                </div>
                
                <Button variant="outline" size="sm" className="w-full mt-2 text-xs">
                  Détails et reçus
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Ressources pédagogiques */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Ressources pédagogiques</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            <div className="p-3 flex items-center justify-between hover:bg-blue-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <BookOpen className="h-4 w-4 text-purple-700" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Algorithmes avancés</h4>
                  <p className="text-xs text-muted-foreground">PDF, 2.3MB</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="p-3 flex items-center justify-between hover:bg-blue-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <BookOpen className="h-4 w-4 text-purple-700" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Bases de données - TP</h4>
                  <p className="text-xs text-muted-foreground">SQL, 1.1MB</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="p-3 text-center">
            <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
              Toutes les ressources
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentDashboardPage;
