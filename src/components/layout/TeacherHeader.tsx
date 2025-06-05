
import React from 'react';
import { Bell, Mail, User, LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../AuthContext';

interface TeacherHeaderProps {
  toggleSidebar: () => void;
}

const TeacherHeader: React.FC<TeacherHeaderProps> = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-14 md:h-16 items-center gap-2 md:gap-4 border-b bg-white px-3 md:px-6 shadow-sm">
      <Button 
        variant="ghost" 
        size="icon" 
        className="text-blue-800 hover:bg-blue-50 h-8 w-8 md:h-10 md:w-10" 
        onClick={toggleSidebar}
      >
        <Menu className="h-4 w-4 md:h-6 md:w-6" />
        <span className="sr-only">Basculer menu</span>
      </Button>
      
      <div className="flex-1" />
      
      <div className="flex items-center gap-2 md:gap-4">
        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-blue-700 hover:bg-blue-50 h-8 w-8 md:h-10 md:w-10"
        >
          <Bell className="h-4 w-4 md:h-5 md:w-5" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-4 w-4 md:h-5 md:w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500"
          >
            3
          </Badge>
          <span className="sr-only">Notifications</span>
        </Button>
        
        {/* Messages */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-blue-700 hover:bg-blue-50 h-8 w-8 md:h-10 md:w-10"
        >
          <Mail className="h-4 w-4 md:h-5 md:w-5" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-4 w-4 md:h-5 md:w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500"
          >
            5
          </Badge>
          <span className="sr-only">Messages</span>
        </Button>
        
        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 md:h-10 md:w-10">
              <Avatar className="h-6 w-6 md:h-8 md:w-8">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback className="bg-blue-600 text-white text-xs md:text-sm">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 md:w-56">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2">
              <User className="h-4 w-4" />
              <span>Mon Profil</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2 text-red-600" onClick={logout}>
              <LogOut className="h-4 w-4" />
              <span>Déconnexion</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default TeacherHeader;
