import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider } from 'react-hook-form';
import * as z from 'zod';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Upload, 
  Trash,
  Save,
  Plus,
  Minus,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Label
} from '@/components/ui/label';
import { 
  Role, 
  User, 
  EducationLevel, 
  CycleType
} from '@/types';
import { generateMockUsers } from '@/data/mockData';

const commonSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Format d'email invalide"),
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  address: z.string().min(10, "L'adresse complète est requise"),
  nationality: z.string().min(2, "La nationalité est requise"),
});

const studentSchema = commonSchema.extend({
  dateOfBirth: z.string().refine(date => !date || new Date(date) <= new Date(), {
    message: "La date de naissance doit être dans le passé",
  }),
  desiredLevel: z.string().min(1, "Le niveau est requis"),
  classe: z.string().min(1, "La classe est requise"),
  cycle: z.string().min(1, "Le cycle est requis"),
  filiere: z.string().min(1, "La filière est requise"),
  studentCode: z.string().optional(),
});

const parentSchema = commonSchema.extend({
  relationshipType: z.string().min(1, "Le lien de parenté est requis"),
  childrenIds: z.array(z.string()).min(1, "Au moins un enfant doit être associé"),
});

const teacherSchema = commonSchema.extend({
  taughtSubjects: z.array(z.string()).min(1, "Au moins une matière doit être enseignée"),
  assignedClasses: z.array(z.string()).min(1, "Au moins une classe doit être assignée"),
});

const UserFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [role, setRole] = useState<Role>('student');
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  
  const classOptions = ["1ère Année Informatique", "2ème Année Droit", "3ème Année Économie"];
  const cycleOptions = ["Licence", "Master", "Prépas", "Ingénierie", "Doctorat"];
  const filiereOptions = ["Informatique", "Droit", "Économie", "Langues", "Sciences Politiques"];
  
  const [uploadedFiles, setUploadedFiles] = useState<{[key: string]: string}>({});
  
  const studentForm = useForm<z.infer<typeof studentSchema>>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      nationality: '',
      dateOfBirth: '',
      desiredLevel: '',
      classe: '',
      cycle: '',
      filiere: '',
      studentCode: '',
    },
  });
  
  const parentForm = useForm<z.infer<typeof parentSchema>>({
    resolver: zodResolver(parentSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      nationality: '',
      relationshipType: '',
      childrenIds: [''],
    },
  });
  
  const teacherForm = useForm<z.infer<typeof teacherSchema>>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      nationality: '',
      taughtSubjects: [''],
      assignedClasses: [''],
    },
  });
  
  useEffect(() => {
    if (isEditMode) {
      const mockUsers = generateMockUsers(30);
      const user = mockUsers.find(u => u.id === id);
      
      if (user) {
        setRole(user.role);
        setUserAvatar(user.avatar || null);
        
        const commonValues = {
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          phone: user.phone || '',
          address: user.address || '',
          nationality: user.nationality || '',
        };
        
        if (user.role === 'student') {
          studentForm.reset({
            ...commonValues,
            dateOfBirth: user.dateOfBirth || '',
            desiredLevel: user.desiredLevel || '',
            classe: user.classe || '',
            cycle: user.cycle || '',
            filiere: user.filiere || '',
            studentCode: user.studentCode || '',
          });
          
          if (user.documents) {
            setUploadedFiles({
              diploma: user.documents.diploma || '',
              identityDocument: user.documents.identityDocument || '',
              registrationForm: user.documents.registrationForm || '',
            });
          }
        } else if (user.role === 'parent') {
          parentForm.reset({
            ...commonValues,
            relationshipType: user.relationshipType || '',
            childrenIds: user.childrenIds || [''],
          });
        } else if (user.role === 'teacher') {
          teacherForm.reset({
            ...commonValues,
            taughtSubjects: user.taughtSubjects || [''],
            assignedClasses: user.assignedClasses || [''],
          });
        }
      }
    }
  }, [id, isEditMode]);
  
  const handleAvatarUpload = () => {
    setTimeout(() => {
      setUserAvatar(`https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`);
      toast.success('Photo de profil téléchargée');
    }, 1000);
  };
  
  const handleDocumentUpload = (documentType: string) => {
    setTimeout(() => {
      setUploadedFiles(prev => ({
        ...prev,
        [documentType]: `document_${documentType}_${Date.now()}.pdf`
      }));
      toast.success('Document téléchargé');
    }, 1000);
  };
  
  const handleDocumentRemove = (documentType: string) => {
    setUploadedFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[documentType];
      return newFiles;
    });
    toast.success('Document supprimé');
  };
  
  const handleAddDynamicField = (formType: 'parent' | 'teacher', field: string) => {
    if (formType === 'teacher') {
      const currentValues = teacherForm.getValues()[field as 'taughtSubjects' | 'assignedClasses'];
      teacherForm.setValue(field as 'taughtSubjects' | 'assignedClasses', [...currentValues, '']);
    } else if (formType === 'parent') {
      const currentValues = parentForm.getValues().childrenIds;
      parentForm.setValue('childrenIds', [...currentValues, '']);
    }
  };
  
  const handleRemoveDynamicField = (formType: 'parent' | 'teacher', field: string, index: number) => {
    if (formType === 'teacher') {
      const currentValues = teacherForm.getValues()[field as 'taughtSubjects' | 'assignedClasses'];
      if (currentValues.length > 1) {
        teacherForm.setValue(
          field as 'taughtSubjects' | 'assignedClasses', 
          currentValues.filter((_, i) => i !== index)
        );
      }
    } else if (formType === 'parent') {
      const currentValues = parentForm.getValues().childrenIds;
      if (currentValues.length > 1) {
        parentForm.setValue('childrenIds', currentValues.filter((_, i) => i !== index));
      }
    }
  };
  
  const onStudentSubmit = (data: z.infer<typeof studentSchema>) => {
    console.log('Student form data:', data);
    console.log('Uploaded files:', uploadedFiles);
    
    const successMessage = isEditMode 
      ? `Les informations de l'étudiant ont été mises à jour` 
      : `Nouvel étudiant créé avec succès`;
      
    toast.success(successMessage);
    navigate('/users');
  };
  
  const onParentSubmit = (data: z.infer<typeof parentSchema>) => {
    console.log('Parent form data:', data);
    const successMessage = isEditMode 
      ? `Les informations du parent ont été mises à jour` 
      : `Nouveau parent créé avec succès`;
      
    toast.success(successMessage);
    navigate('/users');
  };
  
  const onTeacherSubmit = (data: z.infer<typeof teacherSchema>) => {
    console.log('Teacher form data:', data);
    const successMessage = isEditMode 
      ? `Les informations de l'enseignant ont été mises à jour` 
      : `Nouvel enseignant créé avec succès`;
      
    toast.success(successMessage);
    navigate('/users');
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/users')}
          className="mr-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <h1 className="text-2xl font-bold">
          {isEditMode ? 'Modifier un utilisateur' : 'Ajouter un utilisateur'}
        </h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>
            {isEditMode 
              ? `Modifier les informations de l'utilisateur` 
              : `Informations du nouvel utilisateur`
            }
          </CardTitle>
          <CardDescription>
            Remplissez tous les champs obligatoires en fonction du type d'utilisateur
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {!isEditMode && (
            <div className="mb-6">
              <FormLabel>Type d'utilisateur *</FormLabel>
              <Select 
                value={role} 
                onValueChange={(value) => setRole(value as Role)}
              >
                <SelectTrigger className="w-full max-w-xs">
                  <SelectValue placeholder="Sélectionner un type d'utilisateur" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Étudiant</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="teacher">Enseignant</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            <div className="w-40 h-40 rounded-md border border-dashed flex flex-col items-center justify-center">
              {userAvatar ? (
                <div className="relative w-full h-full">
                  <img 
                    src={userAvatar} 
                    alt="User avatar" 
                    className="w-full h-full object-cover rounded-md" 
                  />
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-2 right-2"
                    onClick={() => setUserAvatar(null)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button 
                  variant="outline" 
                  onClick={handleAvatarUpload}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Photo de profil
                </Button>
              )}
            </div>
            
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2">
                Téléchargez une photo de profil pour l'utilisateur (formats : JPG, PNG - max 5MB)
              </p>
              <p className="text-sm text-muted-foreground">
                Cette photo sera utilisée pour l'identification de l'utilisateur dans le système.
              </p>
            </div>
          </div>
          
          <Tabs defaultValue={role} value={role} onValueChange={(value) => setRole(value as Role)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="student">Étudiant</TabsTrigger>
              <TabsTrigger value="parent">Parent</TabsTrigger>
              <TabsTrigger value="teacher">Enseignant</TabsTrigger>
            </TabsList>
            
            <TabsContent value="student">
              <FormProvider {...studentForm}>
                <Form>
                  <form onSubmit={studentForm.handleSubmit(onStudentSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={studentForm.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Prénom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Prénom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="exemple@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Téléphone *</FormLabel>
                            <FormControl>
                              <Input placeholder="+33 6 12 34 56 78" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="nationality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nationalité *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nationalité" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date de naissance *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={studentForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Adresse complète *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Numéro, rue, code postal, ville, pays" 
                              {...field} 
                              rows={3} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={studentForm.control}
                        name="cycle"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cycle *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionner un cycle" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {cycleOptions.map((cycle) => (
                                  <SelectItem key={cycle} value={cycle}>{cycle}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="filiere"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Filière *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionner une filière" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {filiereOptions.map((filiere) => (
                                  <SelectItem key={filiere} value={filiere}>{filiere}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="classe"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Classe *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionner une classe" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {classOptions.map((classe) => (
                                  <SelectItem key={classe} value={classe}>{classe}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={studentForm.control}
                        name="studentCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Code étudiant</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Généré automatiquement si vide" 
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Si laissé vide, un code unique sera généré automatiquement
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Documents</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-md">
                          <div className="flex-1">
                            <p className="font-medium">Dernier diplôme</p>
                            <p className="text-sm text-muted-foreground">Format: PDF (max 5MB)</p>
                          </div>
                          {uploadedFiles.diploma ? (
                            <div className="flex items-center">
                              <span className="text-sm text-blue-600 mr-2">Fichier téléchargé</span>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDocumentRemove('diploma')}
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              variant="outline" 
                              onClick={() => handleDocumentUpload('diploma')}
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Télécharger
                            </Button>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between p-4 border rounded-md">
                          <div className="flex-1">
                            <p className="font-medium">Pièce d'identité</p>
                            <p className="text-sm text-muted-foreground">Format: PDF, JPG, PNG (max 5MB)</p>
                          </div>
                          {uploadedFiles.identityDocument ? (
                            <div className="flex items-center">
                              <span className="text-sm text-blue-600 mr-2">Fichier téléchargé</span>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDocumentRemove('identityDocument')}
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              variant="outline" 
                              onClick={() => handleDocumentUpload('identityDocument')}
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Télécharger
                            </Button>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between p-4 border rounded-md">
                          <div className="flex-1">
                            <p className="font-medium">Document d'inscription signé</p>
                            <p className="text-sm text-muted-foreground">Format: PDF (max 5MB)</p>
                          </div>
                          {uploadedFiles.registrationForm ? (
                            <div className="flex items-center">
                              <span className="text-sm text-blue-600 mr-2">Fichier téléchargé</span>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDocumentRemove('registrationForm')}
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              variant="outline" 
                              onClick={() => handleDocumentUpload('registrationForm')}
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Télécharger
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        variant="outline" 
                        className="mr-2"
                        onClick={() => navigate('/users')}
                      >
                        Annuler
                      </Button>
                      <Button 
                        type="submit"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {isEditMode ? 'Mettre à jour' : 'Enregistrer'}
                      </Button>
                    </div>
                  </form>
                </Form>
              </FormProvider>
            </TabsContent>
            
            <TabsContent value="parent">
              <FormProvider {...parentForm}>
                <Form>
                  <form onSubmit={parentForm.handleSubmit(onParentSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={parentForm.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Prénom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Prénom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={parentForm.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={parentForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="exemple@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={parentForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Téléphone *</FormLabel>
                            <FormControl>
                              <Input placeholder="+33 6 12 34 56 78" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={parentForm.control}
                        name="nationality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nationalité *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nationalité" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={parentForm.control}
                        name="relationshipType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Lien de parenté *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionner un lien" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Père">Père</SelectItem>
                                <SelectItem value="Mère">Mère</SelectItem>
                                <SelectItem value="Tuteur">Tuteur</SelectItem>
                                <SelectItem value="Autre">Autre</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={parentForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Adresse complète *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Numéro, rue, code postal, ville, pays" 
                              {...field} 
                              rows={3} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div>
                      <FormLabel>Enfants associés *</FormLabel>
                      <FormDescription className="mb-2">
                        Ajoutez les codes étudiants des enfants liés à ce parent
                      </FormDescription>
                      
                      {parentForm.watch('childrenIds').map((_, index) => (
                        <div key={index} className="flex items-center gap-2 mt-2">
                          <FormField
                            control={parentForm.control}
                            name={`childrenIds.${index}`}
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormControl>
                                  <Input 
                                    placeholder="Code étudiant" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => handleRemoveDynamicField('parent', 'childrenIds', index)}
                            disabled={parentForm.watch('childrenIds').length <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-2"
                        onClick={() => handleAddDynamicField('parent', 'childrenIds')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter un enfant
                      </Button>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        variant="outline" 
                        className="mr-2"
                        onClick={() => navigate('/users')}
                      >
                        Annuler
                      </Button>
                      <Button 
                        type="submit"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {isEditMode ? 'Mettre à jour' : 'Enregistrer'}
                      </Button>
                    </div>
                  </form>
                </Form>
              </FormProvider>
            </TabsContent>
            
            <TabsContent value="teacher">
              <FormProvider {...teacherForm}>
                <Form>
                  <form onSubmit={teacherForm.handleSubmit(onTeacherSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={teacherForm.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Prénom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Prénom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={teacherForm.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={teacherForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="exemple@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={teacherForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Téléphone *</FormLabel>
                            <FormControl>
                              <Input placeholder="+33 6 12 34 56 78" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={teacherForm.control}
                        name="nationality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nationalité *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nationalité" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={teacherForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Adresse complète *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Numéro, rue, code postal, ville, pays" 
                              {...field} 
                              rows={3} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div>
                      <FormLabel>Matières enseignées *</FormLabel>
                      <FormDescription className="mb-2">
                        Ajoutez toutes les matières enseignées par ce professeur
                      </FormDescription>
                      
                      {teacherForm.watch('taughtSubjects').map((_, index) => (
                        <div key={index} className="flex items-center gap-2 mt-2">
                          <FormField
                            control={teacherForm.control}
                            name={`taughtSubjects.${index}`}
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormControl>
                                  <Input 
                                    placeholder="Matière enseignée" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => handleRemoveDynamicField('teacher', 'taughtSubjects', index)}
                            disabled={teacherForm.watch('taughtSubjects').length <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-2"
                        onClick={() => handleAddDynamicField('teacher', 'taughtSubjects')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter une matière
                      </Button>
                    </div>
                    
                    <div>
                      <FormLabel>Classes assignées *</FormLabel>
                      <FormDescription className="mb-2">
                        Ajoutez toutes les classes assignées à ce professeur
                      </FormDescription>
                      
                      {teacherForm.watch('assignedClasses').map((_, index) => (
                        <div key={index} className="flex items-center gap-2 mt-2">
                          <FormField
                            control={teacherForm.control}
                            name={`assignedClasses.${index}`}
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormControl>
                                  <Select
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder="Sélectionner une classe" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {classOptions.map((classe) => (
                                        <SelectItem key={classe} value={classe}>{classe}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => handleRemoveDynamicField('teacher', 'assignedClasses', index)}
                            disabled={teacherForm.watch('assignedClasses').length <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-2"
                        onClick={() => handleAddDynamicField('teacher', 'assignedClasses')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter une classe
                      </Button>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        variant="outline" 
                        className="mr-2"
                        onClick={() => navigate('/users')}
                      >
                        Annuler
                      </Button>
                      <Button 
                        type="submit"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {isEditMode ? 'Mettre à jour' : 'Enregistrer'}
                      </Button>
                    </div>
                  </form>
                </Form>
              </FormProvider>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserFormPage;
