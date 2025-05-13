
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Home, LogIn } from 'lucide-react';

const loginFormSchema = z.object({
  matricule: z.string().min(1, {
    message: "Le matricule est requis"
  }),
  password: z.string().min(1, {
    message: "Le mot de passe est requis"
  })
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

const StudentLoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      matricule: '',
      password: ''
    }
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    
    try {
      // Pour la démo, on se connecte directement (en production, à remplacer par l'appel API)
      setTimeout(() => {
        // Simulation d'une connexion réussie
        navigate('/student/dashboard');
      }, 1000);
    } catch (error) {
      console.error("Login error:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue lors de la connexion"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 via-blue-600 to-blue-500 flex flex-col">
      {/* Header Bar */}
      <header className="bg-blue-900 text-white shadow-md py-3 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold">TIME UNIVERSITY</h1>
          <span className="hidden md:inline">| Espace Étudiant</span>
        </div>
        <Button variant="ghost" className="text-white hover:bg-blue-800" asChild>
          <Link to="/">
            <Home className="mr-2 h-5 w-5" />
            Accueil
          </Link>
        </Button>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white">TIME University</h1>
            <p className="text-blue-100 mt-2">Portail étudiant</p>
          </div>
          
          <Card className="border-0 shadow-xl animate-fadeIn">
            <CardHeader className="pb-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
              <CardTitle className="text-center text-2xl">Connexion</CardTitle>
              <CardDescription className="text-center text-blue-100">
                Entrez vos identifiants pour accéder à votre espace
              </CardDescription>
            </CardHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4 pt-6">
                  <FormField
                    control={form.control}
                    name="matricule"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Matricule</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: ETUD2023001"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mot de passe</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="•••••••"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="text-right text-sm text-blue-600 hover:text-blue-800">
                    <a href="#">Mot de passe oublié?</a>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600" disabled={isLoading}>
                    {isLoading ? 'Connexion...' : 'Se connecter'}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
          
          <div className="mt-6 p-4 bg-white/10 rounded-lg backdrop-blur-sm text-center text-sm text-white">
            <p className="font-medium mb-2">Pour la démonstration:</p>
            <div className="bg-white/20 p-3 rounded text-left inline-block">
              <p>Matricule: <strong>ETUD2023001</strong></p>
              <p>Mot de passe: <strong>password</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLoginPage;
