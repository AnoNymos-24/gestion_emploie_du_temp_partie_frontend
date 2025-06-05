
import React from 'react';
import { Bell, Menu, User, Settings, LogOut, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

interface StudentHeaderProps {
  toggleSidebar: () => void;
}

const StudentHeader: React.FC<StudentHeaderProps> = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  
  const student = {
    name: 'Moussa Keïta',
    avatar: '/student-avatar.jpg',
    notifications: 3,
    classe: 'Licence 2 - Informatique'
  };

  const handleLogout = () => {
    navigate('/student/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-4 shadow-sm">
      <Button variant="ghost" size="sm" onClick={toggleSidebar} className="md:hidden">
        <Menu className="h-5 w-5" />
      </Button>
      
      <div className="flex-1 flex items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-blue-600">TIME UNIV</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Portail Étudiant</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="relative hover:bg-blue-50"
          onClick={() => navigate('/student/notifications')}
        >
          <Bell className="h-5 w-5" />
          {student.notifications > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-xs animate-pulse">
              {student.notifications}
            </Badge>
          )}
        </Button>
        
        {/* Profil */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="rounded-full hover:bg-blue-50">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={student.avatar} alt={student.name} />
                  <AvatarFallback className="bg-blue-600 text-white font-semibold">MK</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.classe}</p>
                </div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{student.name}</p>
              <p className="text-xs text-muted-foreground">{student.classe}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2" onClick={() => navigate('/student/profile')}>
              <User className="h-4 w-4" />
              <span>Mon profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex gap-2">
              <Settings className="h-4 w-4" />
              <span>Paramètres</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2 text-red-600" onClick={handleLogout}>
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
