
import React from 'react';
import { Bell, Mail, User, LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

interface StudentHeaderProps {
  toggleSidebar: () => void;
}

const StudentHeader: React.FC<StudentHeaderProps> = ({
  toggleSidebar
}) => {
  const navigate = useNavigate();
  
  // Données mockées de l'étudiant
  const student = {
    name: 'Moussa Keïta',
    avatar: '/student-avatar.jpg',
    unreadMessages: 3,
    notifications: 5
  };

  const handleLogout = () => {
    // Dans un environnement réel, ajoutez la logique de déconnexion
    navigate('/student/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-gradient-to-r from-blue-700 to-blue-600 px-4 sm:px-6">
      <Button variant="ghost" size="icon" className="md:hidden text-white" onClick={toggleSidebar}>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Menu</span>
      </Button>
      
      <div className="hidden md:block">
        <h1 className="text-xl font-semibold text-white">Espace étudiant</h1>
      </div>
      
      <div className="flex-1" />
      
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-white">
              <Bell className="h-5 w-5" />
              {student.notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500">
                  {student.notifications}
                </Badge>
              )}
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-4 font-medium">Notifications</div>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              <div className="p-3 hover:bg-muted cursor-pointer">
                <div className="font-medium">Nouvelle note disponible</div>
                <div className="text-sm text-muted-foreground">Votre note de l'examen Mathématiques est disponible</div>
                <div className="text-xs text-muted-foreground mt-1">Il y a 2 heures</div>
              </div>
              <DropdownMenuSeparator />
              <div className="p-3 hover:bg-muted cursor-pointer">
                <div className="font-medium">Rappel de paiement</div>
                <div className="text-sm text-muted-foreground">La 2ème tranche des frais de scolarité est due la semaine prochaine</div>
                <div className="text-xs text-muted-foreground mt-1">Il y a 1 jour</div>
              </div>
              <DropdownMenuSeparator />
              <div className="p-3 hover:bg-muted cursor-pointer">
                <div className="font-medium">Nouveau cours</div>
                <div className="text-sm text-muted-foreground">Un nouveau cours d'Économie a été ajouté à votre emploi du temps</div>
                <div className="text-xs text-muted-foreground mt-1">Il y a 3 jours</div>
              </div>
            </div>
            <DropdownMenuSeparator />
            <div className="p-2 text-center">
              <Button variant="ghost" size="sm" className="w-full text-blue-600">
                Voir toutes les notifications
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-white">
              <Mail className="h-5 w-5" />
              {student.unreadMessages > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500">
                  {student.unreadMessages}
                </Badge>
              )}
              <span className="sr-only">Messages</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-4 font-medium">Messages</div>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              <div className="p-3 hover:bg-muted cursor-pointer">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/teacher-avatar.jpg" />
                    <AvatarFallback>PR</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">Prof. Diallo</div>
                    <div className="text-sm text-muted-foreground truncate">À propos du devoir de la semaine dernière...</div>
                    <div className="text-xs text-muted-foreground mt-1">Il y a 30 min</div>
                  </div>
                </div>
              </div>
              <DropdownMenuSeparator />
              <div className="p-3 hover:bg-muted cursor-pointer">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/admin-avatar.jpg" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">Administration</div>
                    <div className="text-sm text-muted-foreground truncate">Informations concernant les examens finaux...</div>
                    <div className="text-xs text-muted-foreground mt-1">Il y a 1 jour</div>
                  </div>
                </div>
              </div>
            </div>
            <DropdownMenuSeparator />
            <div className="p-2 text-center">
              <Button variant="ghost" size="sm" className="w-full text-blue-600">
                Voir tous les messages
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8 ring-2 ring-white">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback className="bg-blue-300 text-blue-800">MK</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="flex gap-2">
              <User className="h-4 w-4" />
              <span>Mon profil</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              <span>Déconnexion</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default StudentHeader;
