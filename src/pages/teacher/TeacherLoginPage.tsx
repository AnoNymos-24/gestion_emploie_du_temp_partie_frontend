
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const loginFormSchema = z.object({
  email: z.string().email({
    message: "Veuillez saisir une adresse email valide."
  }),
  password: z.string().min(1, {
    message: "Le mot de passe est requis"
  })
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

const TeacherLoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    
    try {
      // Simulate teacher login (replace with actual API call)
      setTimeout(() => {
        navigate('/teacher/dashboard');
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">TIME UNIVERSITY</h1>
          <p className="text-blue-100 mt-2">Portail Enseignant</p>
        </div>
        
        <Card className="border-0 shadow-xl bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-center text-2xl text-blue-800">Connexion Enseignant</CardTitle>
            <CardDescription className="text-center">
              Accédez à votre espace pédagogique
            </CardDescription>
          </CardHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="enseignant@timeuniv.fr"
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
              <CardFooter>
                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
                  disabled={isLoading}
                >
                  {isLoading ? 'Connexion...' : 'Se connecter'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        
        <div className="mt-4 text-center text-sm text-white/80">
          <p>
            Pour la démonstration: <br />
            Email: <strong>teacher@timeuniv.fr</strong> <br />
            Mot de passe: <strong>password</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeacherLoginPage;
