
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  ClipboardList, 
  BookOpen, 
  GraduationCap,
  Clock,
  TrendingUp,
  UserCheck
} from 'lucide-react';

const TeacherDashboardPage: React.FC = () => {
  const stats = [
    {
      title: "Mes Classes",
      value: "4",
      subtitle: "Classes assignées",
      icon: Users,
      color: "bg-blue-500"
    },
    {
      title: "Étudiants",
      value: "127",
      subtitle: "Étudiants au total",
      icon: GraduationCap,
      color: "bg-orange-500"
    },
    {
      title: "Cours cette semaine",
      value: "18h",
      subtitle: "Sur 20h prévues",
      icon: Clock,
      color: "bg-blue-600"
    },
    {
      title: "Messages non lus",
      value: "5",
      subtitle: "Nouveaux messages",
      icon: MessageSquare,
      color: "bg-orange-600"
    }
  ];

  const recentActivities = [
    {
      type: "Devoir",
      title: "Analyse mathématique - Chapitre 5",
      class: "L2 Mathématiques",
      time: "Il y a 2h",
      status: "pending"
    },
    {
      type: "Note",
      title: "TP Programmation Web",
      class: "L3 Informatique",
      time: "Il y a 4h",
      status: "completed"
    },
    {
      type: "Message",
      title: "Question sur le TD de physique",
      class: "L1 Physique",
      time: "Il y a 1j",
      status: "new"
    }
  ];

  const upcomingClasses = [
    {
      subject: "Mathématiques Appliquées",
      class: "L2 Mathématiques",
      time: "14:00 - 16:00",
      room: "Amphi A",
      date: "Aujourd'hui"
    },
    {
      subject: "Programmation Orientée Objet", 
      class: "L3 Informatique",
      time: "09:00 - 11:00",
      room: "Salle Info 1",
      date: "Demain"
    },
    {
      subject: "Physique Quantique",
      class: "L1 Physique", 
      time: "16:00 - 18:00",
      room: "Amphi B",
      date: "Jeudi"
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-4 md:p-6 text-white">
        <h1 className="text-xl md:text-2xl font-bold mb-2">Bienvenue, Professeur Martin</h1>
        <p className="text-blue-100 text-sm md:text-base">Voici un aperçu de votre journée d'enseignement</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-3 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs md:text-sm font-medium text-muted-foreground truncate">
                    {stat.title}
                  </p>
                  <p className="text-lg md:text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {stat.subtitle}
                  </p>
                </div>
                <div className={`p-2 md:p-3 rounded-full ${stat.color} flex-shrink-0`}>
                  <stat.icon className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
        {/* Upcoming Classes */}
        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <Calendar className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
              Prochains Cours
            </CardTitle>
            <CardDescription className="text-sm">
              Vos cours programmés pour les prochains jours
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4">
            {upcomingClasses.map((course, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate">{course.subject}</h4>
                  <p className="text-xs text-muted-foreground truncate">{course.class}</p>
                  <p className="text-xs text-blue-600 truncate">{course.room}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-xs md:text-sm font-medium">{course.time}</p>
                  <Badge variant="outline" className="text-xs">
                    {course.date}
                  </Badge>
                </div>
              </div>
            ))}
            <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-sm">
              Voir tout l'emploi du temps
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
              Activités Récentes
            </CardTitle>
            <CardDescription className="text-sm">
              Vos dernières actions pédagogiques
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge 
                      variant={activity.status === 'new' ? 'default' : 'secondary'}
                      className={`text-xs ${
                        activity.status === 'new' ? 'bg-orange-500' : 
                        activity.status === 'pending' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                    >
                      {activity.type}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm truncate">{activity.title}</h4>
                  <p className="text-xs text-muted-foreground truncate">{activity.class}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4 text-sm">
              Voir toutes les activités
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-2 md:pb-4">
          <CardTitle className="flex items-center gap-2 text-base md:text-lg">
            <ClipboardList className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
            Actions Rapides
          </CardTitle>
          <CardDescription className="text-sm">
            Accès direct aux fonctionnalités principales
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <Button className="h-16 md:h-20 flex flex-col gap-1 md:gap-2 bg-blue-600 hover:bg-blue-700 text-xs md:text-sm">
              <ClipboardList className="h-4 w-4 md:h-6 md:w-6" />
              <span>Créer un Devoir</span>
            </Button>
            <Button className="h-16 md:h-20 flex flex-col gap-1 md:gap-2 bg-orange-500 hover:bg-orange-600 text-xs md:text-sm">
              <UserCheck className="h-4 w-4 md:h-6 md:w-6" />
              <span>Prendre Présence</span>
            </Button>
            <Button className="h-16 md:h-20 flex flex-col gap-1 md:gap-2 bg-blue-700 hover:bg-blue-800 text-xs md:text-sm">
              <GraduationCap className="h-4 w-4 md:h-6 md:w-6" />
              <span>Saisir Notes</span>
            </Button>
            <Button className="h-16 md:h-20 flex flex-col gap-1 md:gap-2 bg-orange-600 hover:bg-orange-700 text-xs md:text-sm">
              <MessageSquare className="h-4 w-4 md:h-6 md:w-6" />
              <span>Envoyer Message</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle className="text-base md:text-lg">Progression Cours</CardTitle>
            <CardDescription className="text-sm">Avancement du programme par matière</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="truncate">Mathématiques L2</span>
                <span className="flex-shrink-0 ml-2">75%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="truncate">Programmation L3</span>
                <span className="flex-shrink-0 ml-2">60%</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="truncate">Physique L1</span>
                <span className="flex-shrink-0 ml-2">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle className="text-base md:text-lg">Heures d'Enseignement</CardTitle>
            <CardDescription className="text-sm">Suivi des heures cette semaine</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-3 md:space-y-4">
              <div className="text-2xl md:text-3xl font-bold text-blue-600">18h</div>
              <div className="text-sm text-muted-foreground">sur 20h prévues</div>
              <Progress value={90} className="h-3" />
              <div className="text-xs text-muted-foreground">
                Excellent rythme cette semaine !
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherDashboardPage;
