import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, Upload, X, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { UserCreatePayload } from '@/types';

// Schema pour le formulaire de base
const baseUserSchema = z.object({
  email: z.string().email('Email invalide'),
  username: z.string().optional(),
  first_name: z.string().min(1, 'Prénom requis'),
  last_name: z.string().min(1, 'Nom requis'),
  identityCarteCode: z.string().min(1, 'Code de carte d\'identité requis'),
  role: z.enum(['admin', 'teacher', 'student', 'parent']),
  avatar: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  nationality: z.string().optional(),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

// Schema pour le profil étudiant
const studentProfileSchema = z.object({
  date_of_birth: z.string().min(1, 'Date de naissance requise'),
  desired_level: z.string().min(1, 'Niveau souhaité requis'),
  cycle: z.string().min(1, 'Cycle requis'),
  filiere: z.string().min(1, 'Filière requise'),
  classe: z.string().min(1, 'Classe requise'),
  student_code: z.string().optional(),
});

// Schema pour le profil parent
const parentProfileSchema = z.object({
  relationship_type: z.string().min(1, 'Type de relation requis'),
  children: z.array(z.string()).min(1, 'Au moins un enfant requis'),
});

// Schema pour le profil enseignant
const teacherProfileSchema = z.object({
  taught_subjects: z.array(z.string()).min(1, 'Au moins une matière requise'),
  assigned_classes: z.array(z.string()).min(1, 'Au moins une classe requise'),
});

// Schema pour les documents étudiants
const studentDocumentsSchema = z.object({
  diploma: z.any().refine((file) => file, 'Diplôme requis'),
  identityDocument: z.any().refine((file) => file, 'Pièce d\'identité requise'),
  registrationForm: z.any().refine((file) => file, 'Formulaire d\'inscription requis'),
});

export default function UserFormPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'teacher' | 'student' | 'parent'>('student');
  const [avatar, setAvatar] = useState<string>('');
  const [createdUserId, setCreatedUserId] = useState<string | null>(null);
  const [children, setChildren] = useState<string[]>(['']);
  const [taughtSubjects, setTaughtSubjects] = useState<string[]>(['']);
  const [assignedClasses, setAssignedClasses] = useState<string[]>(['']);

  // Form pour les informations de base
  const baseForm = useForm<z.infer<typeof baseUserSchema>>({
    resolver: zodResolver(baseUserSchema),
    defaultValues: {
      role: 'student',
      email: '',
      first_name: '',
      last_name: '',
      identityCarteCode: '',
      password: '',
    },
  });

  // Form pour le profil étudiant
  const studentForm = useForm<z.infer<typeof studentProfileSchema>>({
    resolver: zodResolver(studentProfileSchema),
    defaultValues: {
      date_of_birth: '',
      desired_level: '',
      cycle: '',
      filiere: '',
      classe: '',
    },
  });

  // Form pour les documents étudiants
  const documentsForm = useForm<z.infer<typeof studentDocumentsSchema>>({
    resolver: zodResolver(studentDocumentsSchema),
  });

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatar(result);
        baseForm.setValue('avatar', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocumentUpload = (field: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      documentsForm.setValue(field as any, file);
    } else {
      toast.error('Veuillez sélectionner un fichier PDF');
    }
  };

  const addArrayField = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>) => {
    setArray([...array, '']);
  };

  const removeArrayField = (index: number, array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>) => {
    const newArray = array.filter((_, i) => i !== index);
    setArray(newArray);
  };

  const updateArrayField = (index: number, value: string, array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>) => {
    const newArray = [...array];
    newArray[index] = value;
    setArray(newArray);
  };

  // Étape 1: Créer l'utilisateur de base
  const onSubmitStep1 = async (data: z.infer<typeof baseUserSchema>) => {
    try {
      let userPayload: UserCreatePayload = {
        email: data.email,
        username: data.username,
        first_name: data.first_name,
        last_name: data.last_name,
        identityCarteCode: data.identityCarteCode,
        role: selectedRole,
        avatar: data.avatar,
        phone: data.phone,
        address: data.address,
        nationality: data.nationality,
        password: data.password,
      };

      // Ajouter le profil spécifique selon le rôle
      if (selectedRole === 'student') {
        const studentData = studentForm.getValues();
        if (studentData.date_of_birth && studentData.desired_level && studentData.cycle && studentData.filiere && studentData.classe) {
          userPayload.student_profile = {
            date_of_birth: studentData.date_of_birth,
            desired_level: studentData.desired_level,
            cycle: studentData.cycle,
            filiere: studentData.filiere,
            classe: studentData.classe,
            student_code: studentData.student_code,
          };
        }
      } else if (selectedRole === 'parent') {
        userPayload.parent_profile = {
          relationship_type: 'Père', // Default, sera modifié par l'utilisateur
          children: children.filter(child => child.trim() !== ''),
        };
      } else if (selectedRole === 'teacher') {
        userPayload.teacher_profile = {
          taught_subjects: taughtSubjects.filter(subject => subject.trim() !== ''),
          assigned_classes: assignedClasses.filter(cls => cls.trim() !== ''),
        };
      }

      // Simuler la création de l'utilisateur
      const userId = `user_${Date.now()}`;
      setCreatedUserId(userId);

      toast.success('Utilisateur créé avec succès!');

      // Si c'est un étudiant, passer à l'étape 2 pour les documents
      if (selectedRole === 'student') {
        setCurrentStep(2);
      } else {
        // Sinon rediriger vers la liste des utilisateurs
        navigate('/users');
      }
    } catch (error) {
      toast.error('Erreur lors de la création de l\'utilisateur');
    }
  };

  // Étape 2: Upload des documents pour les étudiants
  const onSubmitStep2 = async (data: z.infer<typeof studentDocumentsSchema>) => {
    try {
      // Simuler l'upload des documents
      console.log('Documents à uploader:', data);
      
      toast.success('Documents uploadés avec succès!');
      navigate('/users');
    } catch (error) {
      toast.error('Erreur lors de l\'upload des documents');
    }
  };

  return (
    <div className="container mx-auto py-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/users')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <CardTitle>
              {currentStep === 1 ? 'Ajouter un utilisateur' : 'Documents de l\'étudiant'}
              {currentStep === 2 && <span className="text-sm font-normal ml-2">(Étape 2/2)</span>}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {currentStep === 1 ? (
            <>
              {/* Avatar Upload */}
              <div className="flex flex-col items-center mb-6">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src={avatar} />
                  <AvatarFallback>
                    <Upload className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
                <Label htmlFor="avatar-upload" className="cursor-pointer">
                  <Button variant="outline" size="sm">
                    Choisir une photo
                  </Button>
                  <Input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </Label>
              </div>

              <Form {...baseForm}>
                <form onSubmit={baseForm.handleSubmit(onSubmitStep1)} className="space-y-6">
                  {/* Role Selection */}
                  <div className="space-y-3">
                    <Label>Type d'utilisateur</Label>
                    <RadioGroup
                      value={selectedRole}
                      onValueChange={(value) => {
                        setSelectedRole(value as any);
                        baseForm.setValue('role', value as any);
                      }}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="student" />
                        <Label htmlFor="student">Étudiant</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="parent" id="parent" />
                        <Label htmlFor="parent">Parent</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="teacher" id="teacher" />
                        <Label htmlFor="teacher">Enseignant</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="admin" />
                        <Label htmlFor="admin">Administrateur</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Informations de base */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={baseForm.control}
                      name="first_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Prénom</FormLabel>
                          <FormControl>
                            <Input placeholder="Prénom" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="last_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom</FormLabel>
                          <FormControl>
                            <Input placeholder="Nom" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="email@exemple.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom d'utilisateur (optionnel)</FormLabel>
                          <FormControl>
                            <Input placeholder="nom_utilisateur" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mot de passe</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="********" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="identityCarteCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Code carte d'identité</FormLabel>
                          <FormControl>
                            <Input placeholder="Code CIN" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Téléphone</FormLabel>
                          <FormControl>
                            <Input placeholder="+33 6 12 34 56 78" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={baseForm.control}
                      name="nationality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nationalité</FormLabel>
                          <FormControl>
                            <Input placeholder="Française" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={baseForm.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adresse</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Rue de la République, 75001 Paris" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Champs spécifiques selon le rôle */}
                  {selectedRole === 'student' && (
                    <div className="space-y-4 border-t pt-6">
                      <h3 className="text-lg font-semibold">Informations étudiant</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={studentForm.control}
                          name="date_of_birth"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date de naissance</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={studentForm.control}
                          name="cycle"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Cycle</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Sélectionnez un cycle" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Licence">Licence</SelectItem>
                                  <SelectItem value="Master">Master</SelectItem>
                                  <SelectItem value="Prépas">Prépas</SelectItem>
                                  <SelectItem value="Ingénierie">Ingénierie</SelectItem>
                                  <SelectItem value="Doctorat">Doctorat</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={studentForm.control}
                          name="desired_level"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Niveau souhaité</FormLabel>
                              <FormControl>
                                <Input placeholder="L1, L2, M1..." {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={studentForm.control}
                          name="filiere"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Filière</FormLabel>
                              <FormControl>
                                <Input placeholder="Informatique, Mathématiques..." {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={studentForm.control}
                          name="classe"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Classe</FormLabel>
                              <FormControl>
                                <Input placeholder="Info L1 A" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={studentForm.control}
                          name="student_code"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Code étudiant (optionnel)</FormLabel>
                              <FormControl>
                                <Input placeholder="ETU123456" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  )}

                  {selectedRole === 'parent' && (
                    <div className="space-y-4 border-t pt-6">
                      <h3 className="text-lg font-semibold">Informations parent</h3>
                      <div className="space-y-4">
                        <div>
                          <Label>Type de relation</Label>
                          <Select defaultValue="Père">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Père">Père</SelectItem>
                              <SelectItem value="Mère">Mère</SelectItem>
                              <SelectItem value="Tuteur">Tuteur</SelectItem>
                              <SelectItem value="Autre">Autre</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Enfants</Label>
                          {children.map((child, index) => (
                            <div key={index} className="flex gap-2 mt-2">
                              <Input
                                placeholder="ID de l'enfant"
                                value={child}
                                onChange={(e) => updateArrayField(index, e.target.value, children, setChildren)}
                              />
                              {children.length > 1 && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon"
                                  onClick={() => removeArrayField(index, children, setChildren)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addArrayField(children, setChildren)}
                            className="mt-2"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Ajouter un enfant
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedRole === 'teacher' && (
                    <div className="space-y-4 border-t pt-6">
                      <h3 className="text-lg font-semibold">Informations enseignant</h3>
                      <div className="space-y-4">
                        <div>
                          <Label>Matières enseignées</Label>
                          {taughtSubjects.map((subject, index) => (
                            <div key={index} className="flex gap-2 mt-2">
                              <Input
                                placeholder="Nom de la matière"
                                value={subject}
                                onChange={(e) => updateArrayField(index, e.target.value, taughtSubjects, setTaughtSubjects)}
                              />
                              {taughtSubjects.length > 1 && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon"
                                  onClick={() => removeArrayField(index, taughtSubjects, setTaughtSubjects)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addArrayField(taughtSubjects, setTaughtSubjects)}
                            className="mt-2"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Ajouter une matière
                          </Button>
                        </div>

                        <div>
                          <Label>Classes assignées</Label>
                          {assignedClasses.map((cls, index) => (
                            <div key={index} className="flex gap-2 mt-2">
                              <Input
                                placeholder="Nom de la classe"
                                value={cls}
                                onChange={(e) => updateArrayField(index, e.target.value, assignedClasses, setAssignedClasses)}
                              />
                              {assignedClasses.length > 1 && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon"
                                  onClick={() => removeArrayField(index, assignedClasses, setAssignedClasses)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addArrayField(assignedClasses, setAssignedClasses)}
                            className="mt-2"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Ajouter une classe
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end space-x-4">
                    <Button type="button" variant="outline" onClick={() => navigate('/users')}>
                      Annuler
                    </Button>
                    <Button type="submit">
                      {selectedRole === 'student' ? 'Créer et continuer' : 'Créer l\'utilisateur'}
                    </Button>
                  </div>
                </form>
              </Form>
            </>
          ) : (
            // Étape 2 : Upload des documents pour étudiants
            <Form {...documentsForm}>
              <form onSubmit={documentsForm.handleSubmit(onSubmitStep2)} className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold mb-2">Upload des documents</h3>
                  <p className="text-muted-foreground">
                    Veuillez uploader les documents requis pour finaliser l'inscription de l'étudiant
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <FormField
                    control={documentsForm.control}
                    name="diploma"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dernier diplôme obtenu (PDF)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input
                              type="file"
                              accept=".pdf"
                              onChange={(e) => handleDocumentUpload('diploma', e)}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={documentsForm.control}
                    name="identityDocument"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pièce d'identité (PDF)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input
                              type="file"
                              accept=".pdf"
                              onChange={(e) => handleDocumentUpload('identityDocument', e)}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={documentsForm.control}
                    name="registrationForm"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Document d'inscription signé (PDF)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input
                              type="file"
                              accept=".pdf"
                              onChange={(e) => handleDocumentUpload('registrationForm', e)}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-between">
                  <Button type="button" variant="outline" onClick={() => setCurrentStep(1)}>
                    Retour
                  </Button>
                  <div className="space-x-4">
                    <Button type="button" variant="outline" onClick={() => navigate('/users')}>
                      Finaliser plus tard
                    </Button>
                    <Button type="submit">
                      Finaliser l'inscription
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}