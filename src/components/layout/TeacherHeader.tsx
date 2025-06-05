
import React from 'react';
import { Bell, Mail, User, LogOut, Menu, Settings, Calendar } from 'lucide-react';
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
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 md:gap-4 border-b bg-white px-3 md:px-6 shadow-sm">
      <Button 
        variant="ghost" 
        size="icon" 
        className="text-slate-800 hover:bg-slate-100 h-8 w-8 md:h-10 md:w-10" 
        onClick={toggleSidebar}
      >
        <Menu className="h-4 w-4 md:h-6 md:w-6" />
        <span className="sr-only">Basculer menu</span>
      </Button>
      
      <div className="flex-1 flex items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">TU</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">TIME UNIVERSITY</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Portail Enseignant</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        {/* Quick Actions */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-700 hover:bg-slate-100 h-8 w-8 md:h-10 md:w-10"
        >
          <Calendar className="h-4 w-4 md:h-5 md:w-5" />
          <span className="sr-only">Planning</span>
        </Button>

        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-700 hover:bg-slate-100 h-8 w-8 md:h-10 md:w-10"
        >
          <Bell className="h-4 w-4 md:h-5 md:w-5" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-4 w-4 md:h-5 md:w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500 animate-pulse"
          >
            3
          </Badge>
          <span className="sr-only">Notifications</span>
        </Button>
        
        {/* Messages */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-700 hover:bg-slate-100 h-8 w-8 md:h-10 md:w-10"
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
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 md:h-10 md:w-10 hover:bg-slate-100">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6 md:h-8 md:w-8">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs md:text-sm font-bold">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
                {/* User info visible only on larger screens */}
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-muted-foreground">Enseignant</p>
                </div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 md:w-64">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              <p className="text-xs text-muted-foreground">Mathématiques & Physique</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex gap-2">
              <User className="h-4 w-4" />
              <span>Mon Profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex gap-2">
              <Settings className="h-4 w-4" />
              <span>Paramètres</span>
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
