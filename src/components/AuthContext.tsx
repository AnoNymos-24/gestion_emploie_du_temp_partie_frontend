
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { useToast } from '@/hooks/use-toast';

interface AuthContextProps {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

const adminUser: User = {
  id: 'admin-1',
  name: 'Admin Principal',
  firstName: 'Admin',
  lastName: 'Principal',
  email: 'admin@learnverse.com',
  role: 'admin',
  phone: '+33 1 23 45 67 89',
  address: 'Paris, France',
  nationality: 'Française',
  createdAt: new Date().toISOString(),
};

const teacherUser: User = {
  id: 'teacher-1',
  name: 'Professeur Martin',
  firstName: 'Jean',
  lastName: 'Martin',
  email: 'teacher@timeuniv.fr',
  role: 'teacher',
  phone: '+33 1 23 45 67 90',
  address: 'Lyon, France',
  nationality: 'Française',
  createdAt: new Date().toISOString(),
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`Login attempt: ${email}`);
      
      // Check if it's the admin account
      if (email === adminUser.email && password === 'password') {
        console.log("Admin login successful");
        setUser(adminUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(adminUser));
        
        toast({
          title: "Connexion réussie",
          description: `Bienvenue, ${adminUser.firstName}!`,
        });
        
        return true;
      }
      
      // Check if it's the teacher account
      if (email === teacherUser.email && password === 'password') {
        console.log("Teacher login successful");
        setUser(teacherUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(teacherUser));
        
        toast({
          title: "Connexion réussie",
          description: `Bienvenue, ${teacherUser.firstName}!`,
        });
        
        return true;
      }
      
      console.log("Login failed: Invalid credentials");
      toast({
        title: "Échec de la connexion",
        description: "Email ou mot de passe incorrect",
        variant: "destructive"
      });
      return false;
      
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Erreur de connexion",
        description: "Une erreur est survenue lors de la connexion",
        variant: "destructive"
      });
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès",
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
