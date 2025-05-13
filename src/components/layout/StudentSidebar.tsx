
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  LayoutDashboard, 
  User, 
  Calendar, 
  Bell, 
  GraduationCap, 
  UserCheck, 
  CreditCard, 
  BookOpen, 
  FileText,
  Menu,
  ChevronLeft
} from 'lucide-react';

interface StudentSidebarProps {
  isMobile: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

// Simplifié: moins d'éléments du menu
const studentSidebarItems = [
  {
    title: 'Tableau de Bord',
    icon: LayoutDashboard,
    path: '/student/dashboard'
  },
  {
    title: 'Mon Profil',
    icon: User,
    path: '/student/profile'
  },
  {
    title: 'Emploi du Temps',
    icon: Calendar,
    path: '/student/timetable'
  },
  {
    title: 'Notifications',
    icon: Bell,
    path: '/student/notifications'
  },
  {
    title: 'Notes & Résultats',
    icon: GraduationCap,
    path: '/student/grades'
  },
  {
    title: 'Paiements',
    icon: CreditCard,
    path: '/student/payments'
  },
  {
    title: 'Ressources',
    icon: BookOpen,
    path: '/student/resources'
  }
];

const StudentSidebar: React.FC<StudentSidebarProps> = ({
  isMobile,
  isCollapsed,
  setIsCollapsed
}) => {
  const location = useLocation();
  
  // Données mockées de l'étudiant
  const student = {
    name: 'Moussa Keïta',
    matricule: 'ETUD2023001',
    classe: 'Licence 2',
    filiere: 'Informatique',
    avatar: '/student-avatar.jpg'
  };

  // Sur mobile, par défaut le menu est caché
  return (
    <div className={cn(
      "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r shadow-sm transition-all duration-300", 
      isCollapsed ? "w-[60px]" : "w-[220px]", 
      isMobile && isCollapsed && "hidden"
    )}>
      <div className="flex h-14 items-center justify-between px-2 border-b bg-gradient-to-r from-blue-700 to-blue-600">
        {isCollapsed ? (
          <Button variant="ghost" onClick={() => setIsCollapsed(false)} className="p-1 text-white">
            <Menu className="h-5 w-5" />
          </Button>
        ) : (
          <div className="flex items-center justify-between w-full px-2">
            <h1 className="text-lg font-semibold text-white">TIME UNIV</h1>
            <Button variant="ghost" onClick={() => setIsCollapsed(true)} className="p-1 text-white">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
      
      {!isCollapsed && (
        <div className="p-3 border-b bg-blue-50">
          <div className="flex items-center space-x-3">
            <Avatar className="h-9 w-9 border-2 border-blue-600">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback className="bg-blue-200 text-blue-700">MK</AvatarFallback>
            </Avatar>
            <div className="space-y-0.5">
              <h2 className="text-sm font-semibold">{student.name}</h2>
              <div className="text-xs text-muted-foreground">
                <p>{student.classe} - {student.filiere}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <ScrollArea className="flex-1">
        <div className="space-y-1 py-2 px-1">
          {studentSidebarItems.map(item => (
            <Button
              key={item.title}
              variant="ghost"
              className={cn(
                "w-full justify-start h-9", 
                location.pathname === item.path 
                  ? "bg-blue-50 text-blue-700 font-medium" 
                  : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
              )}
              asChild
            >
              <Link to={item.path}>
                <item.icon className={cn(
                  "h-4 w-4", 
                  isCollapsed ? "mx-auto" : "mr-3",
                  location.pathname === item.path 
                    ? "text-blue-700" 
                    : "text-gray-500"
                )} />
                {!isCollapsed && <span className="text-sm">{item.title}</span>}
              </Link>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default StudentSidebar;
