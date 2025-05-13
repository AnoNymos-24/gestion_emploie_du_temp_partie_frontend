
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
  ChevronRight 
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
    nextPaymentDate: '15/06/2025'
  };

  const upcomingCourses = [
    { id: 1, subject: 'Algorithmes', teacher: 'Dr. Diallo', time: '10:00 - 12:00', day: 'Lundi' },
    { id: 2, subject: 'Bases de données', teacher: 'Prof. Sow', time: '14:00 - 16:00', day: 'Lundi' },
    { id: 3, subject: 'Réseaux', teacher: 'Dr. Camara', time: '08:00 - 10:00', day: 'Mardi' },
  ];

  const recentNotifications = [
    { id: 1, title: 'Nouvelle note disponible', message: 'Mathématiques: 16/20', time: 'Il y a 2h' },
    { id: 2, title: 'Rappel de paiement', message: '2ème tranche des frais de scolarité', time: 'Il y a 1j' },
    { id: 3, title: 'Nouveau cours', message: 'Ajout d\'un cours d\'Économie', time: 'Il y a 3j' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Examen d\'Algorithmes', date: '20/05/2025', location: 'Salle 101' },
    { id: 2, title: 'Tournoi sportif', date: '25/05/2025', location: 'Terrain de sport' },
    { id: 3, title: 'Conférence', date: '01/06/2025', location: 'Amphithéâtre A' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in-50 slide-in-from-bottom-6 duration-500">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold">Bienvenue, {student.name}!</h1>
        <p className="text-muted-foreground">Voici le résumé de votre situation académique</p>
      </div>
      
      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Moyenne générale</p>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold">{student.averageGrade}</p>
                  <span className="text-sm text-muted-foreground mb-1">/20</span>
                </div>
              </div>
              <div className="p-2 bg-blue-100 rounded-full">
                <GraduationCap className="h-5 w-5 text-blue-700" />
              </div>
            </div>
            <div className="mt-3">
              <Progress value={student.averageGrade * 5} className="h-2" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Taux de présence</p>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold">{student.attendance}%</p>
                </div>
              </div>
              <div className="p-2 bg-green-100 rounded-full">
                <Calendar className="h-5 w-5 text-green-700" />
              </div>
            </div>
            <div className="mt-3">
              <Progress value={student.attendance} className="h-2 bg-gray-200">
                <div className="h-full bg-green-500 rounded-full" />
              </Progress>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Paiement des frais</p>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold">{student.paymentProgress}%</p>
                </div>
              </div>
              <div className="p-2 bg-orange-100 rounded-full">
                <CreditCard className="h-5 w-5 text-orange-700" />
              </div>
            </div>
            <div className="mt-3">
              <Progress value={student.paymentProgress} className="h-2 bg-gray-200">
                <div className={`h-full rounded-full ${
                  student.paymentProgress > 80 ? 'bg-green-500' : 
                  student.paymentProgress > 50 ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
              </Progress>
              <p className="text-xs text-muted-foreground mt-2">
                Prochaine échéance: {student.nextPaymentDate}
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ressources disponibles</p>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold">24</p>
                </div>
              </div>
              <div className="p-2 bg-purple-100 rounded-full">
                <BookOpen className="h-5 w-5 text-purple-700" />
              </div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-3">
              <span>12 cours</span>
              <span>8 TP</span>
              <span>4 examens</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Contenu principal */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Emploi du temps */}
        <Card className="col-span-full lg:col-span-1 hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Prochains cours</CardTitle>
              <CardDescription>Votre emploi du temps pour aujourd'hui</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">
              <Calendar className="h-4 w-4 mr-1" />
              Voir tout
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingCourses.map(course => (
                <div key={course.id} className="flex justify-between items-center p-3 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <CalendarDays className="h-5 w-5 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="font-medium">{course.subject}</h4>
                      <p className="text-sm text-muted-foreground">{course.teacher}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{course.time}</p>
                    <p className="text-sm text-muted-foreground">{course.day}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Notifications et événements */}
        <Card className="col-span-full lg:col-span-1 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle>Dernières informations</CardTitle>
            <CardDescription>Notifications et événements importants</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="notifications">
              <div className="px-6">
                <TabsList className="w-full">
                  <TabsTrigger value="notifications" className="flex-1">Notifications</TabsTrigger>
                  <TabsTrigger value="events" className="flex-1">Événements</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="notifications" className="m-0 pt-2">
                <div className="space-y-1">
                  {recentNotifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className="flex items-start gap-3 p-4 hover:bg-blue-50 transition-colors cursor-pointer border-b"
                    >
                      <div className="bg-blue-100 rounded-full p-2 mt-1">
                        <Bell className="h-4 w-4 text-blue-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{notification.title}</h4>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                    </div>
                  ))}
                </div>
                <div className="p-4 text-center">
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    Voir toutes les notifications
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="events" className="m-0 pt-2">
                <div className="space-y-1">
                  {upcomingEvents.map(event => (
                    <div 
                      key={event.id} 
                      className="flex items-start gap-3 p-4 hover:bg-blue-50 transition-colors cursor-pointer border-b"
                    >
                      <div className="bg-orange-100 rounded-full p-2 mt-1">
                        <CalendarDays className="h-4 w-4 text-orange-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.location}</p>
                        <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                    </div>
                  ))}
                </div>
                <div className="p-4 text-center">
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    Voir tous les événements
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        {/* Dernières activités et ressources */}
        <Card className="col-span-full lg:col-span-1 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle>Activités récentes</CardTitle>
            <CardDescription>Dernières contributions et ressources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="/teacher-avatar.jpg" />
                    <AvatarFallback>PD</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">Dr. Diallo a ajouté un nouveau cours</h4>
                    <p className="text-sm text-muted-foreground">Algorithmes avancés - PDF, 2.3MB</p>
                    <p className="text-xs text-muted-foreground mt-1">Il y a 3 heures</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="/teacher-avatar2.jpg" />
                    <AvatarFallback>PS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">Prof. Sow a ajouté un TP</h4>
                    <p className="text-sm text-muted-foreground">Bases de données - SQL</p>
                    <p className="text-xs text-muted-foreground mt-1">Il y a 1 jour</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-green-100 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-green-700" />
                  </div>
                  <div>
                    <h4 className="font-medium">Note attribuée</h4>
                    <p className="text-sm text-muted-foreground">Mathématiques: 16/20</p>
                    <p className="text-xs text-muted-foreground mt-1">Il y a 2 jours</p>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                Toutes les activités
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Graphiques et statistiques scolaires */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Résultats académiques</CardTitle>
            <CardDescription>Performance par matière</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Algorithmes</span>
                  <span className="font-medium">17/20</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Mathématiques</span>
                  <span className="font-medium">16/20</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Bases de données</span>
                  <span className="font-medium">14/20</span>
                </div>
                <Progress value={70} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Réseaux</span>
                  <span className="font-medium">15/20</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Anglais</span>
                  <span className="font-medium">13/20</span>
                </div>
                <Progress value={65} className="h-2" />
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Semestre 1</Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Paiements des frais de scolarité</CardTitle>
            <CardDescription>Statut des paiements par tranche</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[180px] flex items-center justify-center p-4">
              <div className="w-40 h-40 rounded-full border-8 border-gray-100 relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-green-500 border-r-yellow-500 border-b-red-500"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold">67%</div>
                  <div className="text-sm text-muted-foreground">payé</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>1ère tranche</span>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Payé - 15/01/2025
                </Badge>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span>2ème tranche</span>
                </div>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  En attente - 15/06/2025
                </Badge>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span>3ème tranche</span>
                </div>
                <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                  À venir - 15/09/2025
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
