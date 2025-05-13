
import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, Save, Mail, Phone, MapPin, User, Calendar, GraduationCap, Building } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const profileFormSchema = z.object({
  email: z.string().email({
    message: "Veuillez saisir une adresse email valide."
  }),
  phone: z.string().min(8, {
    message: "Le numéro de téléphone doit avoir au moins 8 chiffres."
  }),
  address: z.string().min(10, {
    message: "Veuillez saisir une adresse complète."
  }),
  emergencyContact: z.string().min(8, {
    message: "Veuillez saisir un contact d'urgence valide."
  }),
  bio: z.string().optional()
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const StudentProfilePage: React.FC = () => {
  const [editing, setEditing] = useState(false);
  
  // Données mockées de l'étudiant
  const student = {
    id: 'ETUD2023001',
    name: 'Moussa Keïta',
    firstName: 'Moussa',
    lastName: 'Keïta',
    dateOfBirth: '15/05/1998',
    placeOfBirth: 'Conakry, Guinée',
    nationality: 'Guinéenne',
    gender: 'Masculin',
    avatar: '/student-avatar.jpg',
    email: 'moussa.keita@timeuniversity.edu',
    phone: '+224 623 45 67 89',
    address: '123 Rue Principale, Quartier Ratoma, Conakry, Guinée',
    emergencyContact: '+224 628 12 34 56 (Père)',
    bio: 'Étudiant en Licence 2 Informatique, passionné par la programmation et les nouvelles technologies.',
    registrationDate: '01/09/2023',
    academicLevel: 'Licence 2',
    specialization: 'Informatique',
    department: 'Sciences et Technologies',
    status: 'Actif'
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      email: student.email,
      phone: student.phone,
      address: student.address,
      emergencyContact: student.emergencyContact,
      bio: student.bio
    }
  });

  const onSubmit = (values: ProfileFormValues) => {
    console.log(values);
    toast({
      title: "Profil mis à jour",
      description: "Vos informations personnelles ont été mises à jour avec succès."
    });
    setEditing(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mon Profil</h1>
          <p className="text-muted-foreground">Consultez et modifiez vos informations personnelles</p>
        </div>
        <Button 
          variant={editing ? "default" : "outline"} 
          onClick={() => setEditing(!editing)}
          className={editing ? "bg-blue-600 hover:bg-blue-700" : ""}
        >
          {editing ? <Save className="mr-2 h-4 w-4" /> : <Edit className="mr-2 h-4 w-4" />}
          {editing ? "Enregistrer" : "Modifier"}
        </Button>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profil et informations de base */}
        <Card className="lg:col-span-1 hover:shadow-md transition-shadow">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24 border-4 border-blue-100">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback className="text-2xl bg-blue-200 text-blue-700">MK</AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-2xl">{student.name}</CardTitle>
            <CardDescription>
              Matricule: {student.id}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Informations personnelles</span>
              </div>
              <div className="ml-6 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Nom:</span>
                  <span>{student.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Prénom:</span>
                  <span>{student.firstName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Genre:</span>
                  <span>{student.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Nationalité:</span>
                  <span>{student.nationality}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Date et lieu de naissance</span>
              </div>
              <div className="ml-6 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{student.dateOfBirth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Lieu:</span>
                  <span>{student.placeOfBirth}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="h-4 w-4" />
                <span>Formation académique</span>
              </div>
              <div className="ml-6 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Niveau:</span>
                  <span>{student.academicLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Filière:</span>
                  <span>{student.specialization}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Département:</span>
                  <span>{student.department}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building className="h-4 w-4" />
                <span>Inscription</span>
              </div>
              <div className="ml-6 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{student.registrationDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Statut:</span>
                  <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-800">{student.status}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Coordonnées et informations éditables */}
        <Card className="lg:col-span-2 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Informations de contact</CardTitle>
            <CardDescription>
              Ces informations peuvent être modifiées pour maintenir vos coordonnées à jour
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="contact">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="contact" className="flex-1">Coordonnées</TabsTrigger>
                <TabsTrigger value="documents" className="flex-1">Documents</TabsTrigger>
                <TabsTrigger value="security" className="flex-1">Sécurité</TabsTrigger>
              </TabsList>
              
              <TabsContent value="contact" className="mt-0">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Mail className="h-4 w-4" />
                        <span>Adresse email</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input {...field} disabled={!editing} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Phone className="h-4 w-4" />
                        <span>Numéro de téléphone</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input {...field} disabled={!editing} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>Adresse</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Textarea 
                                {...field} 
                                disabled={!editing}
                                rows={3}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Phone className="h-4 w-4" />
                        <span>Contact d'urgence</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="emergencyContact"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input {...field} disabled={!editing} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <User className="h-4 w-4" />
                        <span>Biographie</span>
                      </div>
                      <FormField
                        control={form.control}
                        name="bio"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Textarea 
                                {...field} 
                                disabled={!editing}
                                rows={4}
                                placeholder="Parlez-nous un peu de vous..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    {editing && (
                      <div className="flex justify-end">
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                          <Save className="mr-2 h-4 w-4" />
                          Enregistrer les modifications
                        </Button>
                      </div>
                    )}
                  </form>
                </Form>
              </TabsContent>
              
              <TabsContent value="documents" className="mt-0">
                <div className="space-y-4">
                  <div className="p-8 text-center border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">
                      Cette section vous permet de consulter et télécharger vos documents administratifs.
                    </p>
                    <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                      Consulter mes documents
                    </Button>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="security" className="mt-0">
                <div className="space-y-4">
                  <div className="p-8 text-center border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">
                      Cette section vous permet de gérer la sécurité de votre compte, modifier votre mot de passe, etc.
                    </p>
                    <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                      Gérer la sécurité
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfilePage;
