
import React from 'react';
import { Bell, User, LogOut, Menu } from 'lucide-react';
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
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-gradient-to-r from-blue-700 to-blue-600 px-4">
      <Button variant="ghost" size="icon" className="text-white" onClick={toggleSidebar}>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Menu</span>
      </Button>
      
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-lg font-semibold text-white">Espace étudiant</h1>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-white">
          <Bell className="h-5 w-5" />
          {student.notifications > 0 && (
            <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 bg-orange-500 text-[10px]">
              {student.notifications}
            </Badge>
          )}
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8 ring-2 ring-white">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback className="bg-blue-300 text-blue-800">MK</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="flex items-center gap-3 p-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{student.name}</p>
                <p className="text-xs text-muted-foreground">Licence 2 - Informatique</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/student/profile" className="flex gap-2 cursor-pointer">
                <User className="h-4 w-4" />
                <span>Mon profil</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="flex gap-2 cursor-pointer">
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

// Ajout de l'import manquant
import { Link } from 'react-router-dom';
