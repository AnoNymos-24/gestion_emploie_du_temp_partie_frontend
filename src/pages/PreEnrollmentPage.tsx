import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Upload, Download, CreditCard, Building, CreditCardIcon, Eye, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { PreEnrollmentApplication, EducationLevel, PaymentMethod } from '@/types';

// Schéma de validation pour étape 1 - Informations personnelles
const personalInfoSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  dateOfBirth: z.string().refine(date => new Date(date) <= new Date(), {
    message: "La date de naissance doit être dans le passé",
  }),
  placeOfBirth: z.string().min(2, "Le lieu de naissance est requis"),
  nationality: z.string().min(2, "La nationalité est requise"),
  email: z.string().email("Format d'email invalide"),
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  address: z.string().min(10, "L'adresse complète est requise"),
  desiredLevel: z.enum(['Licence', 'Master', 'Ingénierie', 'Doctorat']),
  desiredProgram: z.string().min(2, "Veuillez sélectionner un programme"),
});

// Schéma de validation pour étape 2 - Documents
const documentsSchema = z.object({
  diploma: z.string().min(1, "Le diplôme est requis"),
  transcripts: z.array(z.string()).min(1, "Au moins un relevé de notes est requis"),
  identityDocument: z.string().min(1, "Un document d'identité est requis"),
  applicationForm: z.string().min(1, "Le formulaire de candidature est requis"),
});

// Schéma de validation pour étape 3 - Paiement
const paymentSchema = z.object({
  paymentMethod: z.enum(['credit_card', 'paypal', 'bank_transfer']),
  paymentProof: z.string().optional(),
});

// Mock data for programs based on level
const programsByLevel: Record<EducationLevel, string[]> = {
  'Licence': ['Informatique', 'Gestion', 'Droit', 'Langues Étrangères', 'Sciences Politiques'],
  'Master': ['Marketing Digital', 'Finance', 'Ressources Humaines', 'Intelligence Artificielle', 'Management International'],
  'Ingénierie': ['Génie Civil', 'Génie Électrique', 'Génie Informatique', 'Télécommunications', 'Robotique'],
  'Doctorat': ['Sciences Informatiques', 'Économie', 'Littérature', 'Biologie', 'Physique Quantique'],
};

const PreEnrollmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState(33);
  const [formData, setFormData] = useState<Partial<PreEnrollmentApplication>>({
    completedStep: 1,
    paymentStatus: 'pending',
    applicationStatus: 'pending',
  });
  
  const [availablePrograms, setAvailablePrograms] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState<{[key: string]: boolean}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  
  // Initialize the form with local storage data if available
  useEffect(() => {
    const savedData = localStorage.getItem('preEnrollmentData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData(parsedData);
      
      // Set current step based on the last completed step
      if (parsedData.completedStep) {
        setCurrentStep(parsedData.completedStep as 1 | 2 | 3);
        setProgress(parsedData.completedStep * 33);
        
        // If level is already selected, set available programs
        if (parsedData.desiredLevel) {
          setAvailablePrograms(programsByLevel[parsedData.desiredLevel as EducationLevel]);
        }
      }
    }
  }, []);
  
  // Save form data to local storage on changes
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem('preEnrollmentData', JSON.stringify(formData));
    }
  }, [formData]);
  
  // Step 1 form
  const personalInfoForm = useForm<z.infer<typeof personalInfoSchema>>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      dateOfBirth: formData.dateOfBirth || '',
      placeOfBirth: formData.placeOfBirth || '',
      nationality: formData.nationality || '',
      email: formData.email || '',
      phone: formData.phone || '',
      address: formData.address || '',
      desiredLevel: formData.desiredLevel as EducationLevel || undefined,
      desiredProgram: formData.desiredProgram || '',
    },
  });
  
  // Step 2 form
  const documentsForm = useForm<z.infer<typeof documentsSchema>>({
    resolver: zodResolver(documentsSchema),
    defaultValues: {
      diploma: formData.documents?.diploma || '',
      transcripts: formData.documents?.transcripts || [],
      identityDocument: formData.documents?.identityDocument || '',
      applicationForm: formData.documents?.applicationForm || '',
    },
  });
  
  // Step 3 form
  const paymentForm = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      paymentMethod: formData.paymentMethod || undefined,
      paymentProof: formData.documents?.paymentProof || '',
    },
  });
  
  // Handle level change to update available programs
  const handleLevelChange = (level: EducationLevel) => {
    setAvailablePrograms(programsByLevel[level]);
    personalInfoForm.setValue('desiredProgram', ''); // Reset program when level changes
  };
  
  // Mock file upload function
  const handleFileUpload = (fieldName: string, multiple = false) => {
    setIsUploading(prev => ({ ...prev, [fieldName]: true }));
    
    // Simulate upload delay
    setTimeout(() => {
      if (multiple) {
        const existingFiles = documentsForm.getValues(fieldName as 'transcripts') || [];
        documentsForm.setValue(fieldName as 'transcripts', [...existingFiles, `/documents/mock_${fieldName}_${Date.now()}.pdf`]);
      } else if (fieldName === 'paymentProof') {
        paymentForm.setValue('paymentProof', `/documents/mock_${fieldName}_${Date.now()}.pdf`);
      } else {
        documentsForm.setValue(fieldName as 'diploma' | 'identityDocument' | 'applicationForm', `/documents/mock_${fieldName}_${Date.now()}.pdf`);
      }
      
      setIsUploading(prev => ({ ...prev, [fieldName]: false }));
      toast.success(`Le fichier a été téléchargé avec succès`);
    }, 1500);
  };
  
  // Mock remove file function
  const handleRemoveFile = (fieldName: string, index?: number) => {
    if (fieldName === 'transcripts' && typeof index === 'number') {
      const transcripts = documentsForm.getValues('transcripts');
      documentsForm.setValue('transcripts', transcripts.filter((_, i) => i !== index));
    } else if (fieldName === 'paymentProof') {
      paymentForm.setValue('paymentProof', '');
    } else {
      documentsForm.setValue(fieldName as 'diploma' | 'identityDocument' | 'applicationForm', '');
    }
    
    toast.success(`Le fichier a été supprimé`);
  };
  
  // Handle form submission for each step
  const handlePersonalInfoSubmit = (data: z.infer<typeof personalInfoSchema>) => {
    setFormData(prev => ({ ...prev, ...data, completedStep: 2 }));
    setCurrentStep(2);
    setProgress(66);
  };
  
  const handleDocumentsSubmit = (data: z.infer<typeof documentsSchema>) => {
    setFormData(prev => ({ 
      ...prev, 
      documents: { 
        ...prev.documents,
        ...data
      }, 
      completedStep: 3 
    }));
    setCurrentStep(3);
    setProgress(100);
  };
  
  const handlePaymentSubmit = (data: z.infer<typeof paymentSchema>) => {
    setIsSubmitting(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const fullFormData: PreEnrollmentApplication = {
        id: `app-${Date.now()}`,
        firstName: formData.firstName!,
        lastName: formData.lastName!,
        dateOfBirth: formData.dateOfBirth!,
        placeOfBirth: formData.placeOfBirth!,
        nationality: formData.nationality!,
        email: formData.email!,
        phone: formData.phone!,
        address: formData.address!,
        desiredLevel: formData.desiredLevel as EducationLevel,
        desiredProgram: formData.desiredProgram!,
        documents: {
          diploma: formData.documents?.diploma!,
          transcripts: formData.documents?.transcripts!,
          identityDocument: formData.documents?.identityDocument!,
          applicationForm: formData.documents?.applicationForm!,
          paymentProof: data.paymentMethod === 'bank_transfer' ? data.paymentProof : undefined,
        },
        paymentMethod: data.paymentMethod,
        paymentStatus: 'completed',
        applicationStatus: 'pending',
        submittedAt: new Date().toISOString(),
        completedStep: 3,
      };
      
      // Save the complete form data
      localStorage.setItem('preEnrollmentData', JSON.stringify(fullFormData));
      
      setIsSubmitting(false);
      setIsPaymentComplete(true);
      
      // After successful submission, clear localStorage after a delay for user to see confirmation
      setTimeout(() => {
        localStorage.removeItem('preEnrollmentData');
        navigate('/pre-enrollment-success');
      }, 3000);
    }, 2000);
  };
  
  // Handle mock payment process
  const processPayment = (method: PaymentMethod) => {
    if (method === 'bank_transfer') {
      // For bank transfer, we need to upload proof
      return;
    }
    
    toast.success(`Redirection vers la plateforme de paiement`);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsPaymentComplete(true);
      paymentForm.handleSubmit(handlePaymentSubmit)();
    }, 2000);
  };
  
  // Handle step navigation
  const goBack = () => {
    if (currentStep === 1) return;
    
    const newStep = currentStep - 1 as 1 | 2 | 3;
    setCurrentStep(newStep);
    setProgress(newStep * 33);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 via-blue-600 to-blue-500">
      {/* Header Bar */}
      <header className="bg-blue-900 text-white shadow-md py-3 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold">TIME UNIVERSITY</h1>
          <span className="hidden md:inline">| Formulaire de Pré-inscription</span>
        </div>
        <Button variant="ghost" className="text-white hover:bg-blue-800" asChild>
          <Link to="/">
            <Home className="mr-2 h-5 w-5" />
            Accueil
          </Link>
        </Button>
      </header>
      
      <div className="w-full mx-auto px-4 py-8 min-h-[calc(100vh-70px)]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Pré-inscription</h1>
          <p className="mt-2 text-blue-100">Complétez tous les champs requis pour soumettre votre candidature</p>
        </div>
        
        <div className="space-y-4 max-w-5xl mx-auto">
          <Progress value={progress} className="h-2 bg-blue-300" />
          
          <div className="flex justify-between text-sm">
            <div className={`${currentStep >= 1 ? 'text-white' : 'text-blue-200'}`}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${currentStep >= 1 ? 'bg-orange-500 text-white' : 'bg-blue-300 bg-opacity-50'}`}>
                  {currentStep > 1 ? <Check className="h-5 w-5" /> : '1'}
                </div>
                <span>Informations personnelles</span>
              </div>
            </div>
            
            <div className={`${currentStep >= 2 ? 'text-white' : 'text-blue-200'}`}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${currentStep >= 2 ? 'bg-orange-500 text-white' : 'bg-blue-300 bg-opacity-50'}`}>
                  {currentStep > 2 ? <Check className="h-5 w-5" /> : '2'}
                </div>
                <span>Documents requis</span>
              </div>
            </div>
            
            <div className={`${currentStep >= 3 ? 'text-white' : 'text-blue-200'}`}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${currentStep >= 3 ? 'bg-orange-500 text-white' : 'bg-blue-300 bg-opacity-50'}`}>
                  {currentStep > 3 ? <Check className="h-5 w-5" /> : '3'}
                </div>
                <span>Paiement</span>
              </div>
            </div>
          </div>
        </div>
        
        <Card className="bg-white shadow-xl border-0 max-w-5xl mx-auto mt-6 animate-fadeIn">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
            <CardTitle>
              {currentStep === 1 && "Étape 1: Informations personnelles"}
              {currentStep === 2 && "Étape 2: Documents requis"}
              {currentStep === 3 && "Étape 3: Frais de dossier"}
            </CardTitle>
            <CardDescription className="text-blue-100">
              {currentStep === 1 && "Veuillez remplir tous les champs obligatoires ci-dessous"}
              {currentStep === 2 && "Téléchargez tous les documents requis pour votre candidature"}
              {currentStep === 3 && "Payez les frais de dossier pour finaliser votre candidature"}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="px-6 py-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <Form {...personalInfoForm}>
                <form onSubmit={personalInfoForm.handleSubmit(handlePersonalInfoSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={personalInfoForm.control}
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
                      control={personalInfoForm.control}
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
                      control={personalInfoForm.control}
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
                    
                    <FormField
                      control={personalInfoForm.control}
                      name="placeOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Lieu de naissance *</FormLabel>
                          <FormControl>
                            <Input placeholder="Ville de naissance" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={personalInfoForm.control}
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
                      control={personalInfoForm.control}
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
                      control={personalInfoForm.control}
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
                  </div>
                  
                  <FormField
                    control={personalInfoForm.control}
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
                  
                  <Separator />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={personalInfoForm.control}
                      name="desiredLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Niveau souhaité *</FormLabel>
                          <Select 
                            onValueChange={(value) => {
                              field.onChange(value);
                              handleLevelChange(value as EducationLevel);
                            }}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="bg-white">
                                <SelectValue placeholder="Sélectionnez un niveau" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Licence">Licence</SelectItem>
                              <SelectItem value="Master">Master</SelectItem>
                              <SelectItem value="Ingénierie">Cycle d'Ingénierie</SelectItem>
                              <SelectItem value="Doctorat">Doctorat</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={personalInfoForm.control}
                      name="desiredProgram"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Programme souhaité *</FormLabel>
                          <Select 
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            disabled={availablePrograms.length === 0}
                          >
                            <FormControl>
                              <SelectTrigger className="bg-white">
                                <SelectValue placeholder="Sélectionnez un programme" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {availablePrograms.map((program) => (
                                <SelectItem key={program} value={program}>
                                  {program}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Veuillez d'abord choisir un niveau d'études
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </form>
              </Form>
            )}
            
            {/* Step 2: Documents */}
            {currentStep === 2 && (
              <Form {...documentsForm}>
                <form onSubmit={documentsForm.handleSubmit(handleDocumentsSubmit)} className="space-y-6">
                  <div className="space-y-6">
                    <FormField
                      control={documentsForm.control}
                      name="diploma"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Diplôme *</FormLabel>
                          <div className="flex items-center gap-4">
                            {!field.value ? (
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => handleFileUpload('diploma')}
                                disabled={isUploading.diploma}
                                className="w-full"
                              >
                                {isUploading.diploma ? (
                                  <span>Téléchargement en cours...</span>
                                ) : (
                                  <>
                                    <Upload className="mr-2 h-4 w-4" />
                                    <span>Télécharger votre diplôme</span>
                                  </>
                                )}
                              </Button>
                            ) : (
                              <div className="flex items-center justify-between p-3 border rounded-md w-full">
                                <span className="text-sm truncate">Document téléchargé</span>
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="text-red-500 hover:text-red-700"
                                    onClick={() => handleRemoveFile('diploma')}
                                  >
                                    Supprimer
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                          <FormDescription>
                            Formats acceptés: PDF, JPG, PNG (max 5MB)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={documentsForm.control}
                      name="transcripts"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Relevés de notes des deux dernières années *</FormLabel>
                          <div className="space-y-3">
                            {field.value.length > 0 && (
                              <div className="space-y-2">
                                {field.value.map((transcript, index) => (
                                  <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                                    <span className="text-sm truncate">Relevé #{index + 1}</span>
                                    <div className="flex gap-2">
                                      <Button size="sm" variant="outline">
                                        <Eye className="h-4 w-4" />
                                      </Button>
                                      <Button 
                                        size="sm" 
                                        variant="outline" 
                                        className="text-red-500 hover:text-red-700"
                                        onClick={() => handleRemoveFile('transcripts', index)}
                                      >
                                        Supprimer
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => handleFileUpload('transcripts', true)}
                              disabled={isUploading.transcripts}
                              className="w-full"
                            >
                              {isUploading.transcripts ? (
                                <span>Téléchargement en cours...</span>
                              ) : (
                                <>
                                  <Upload className="mr-2 h-4 w-4" />
                                  <span>Ajouter un relevé de notes</span>
                                </>
                              )}
                            </Button>
                          </div>
                          <FormDescription>
                            Vous pouvez télécharger plusieurs fichiers. Formats acceptés: PDF, JPG, PNG (max 5MB)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={documentsForm.control}
                      name="identityDocument"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pièce d'identité (carte d'identité ou passeport) *</FormLabel>
                          <div className="flex items-center gap-4">
                            {!field.value ? (
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => handleFileUpload('identityDocument')}
                                disabled={isUploading.identityDocument}
                                className="w-full"
                              >
                                {isUploading.identityDocument ? (
                                  <span>Téléchargement en cours...</span>
                                ) : (
                                  <>
                                    <Upload className="mr-2 h-4 w-4" />
                                    <span>Télécharger votre pièce d'identité</span>
                                  </>
                                )}
                              </Button>
                            ) : (
                              <div className="flex items-center justify-between p-3 border rounded-md w-full">
                                <span className="text-sm truncate">Document téléchargé</span>
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="text-red-500 hover:text-red-700"
                                    onClick={() => handleRemoveFile('identityDocument')}
                                  >
                                    Supprimer
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                          <FormDescription>
                            Formats acceptés: PDF, JPG, PNG (max 5MB)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={documentsForm.control}
                      name="applicationForm"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Formulaire de candidature *</FormLabel>
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Button type="button" variant="outline" className="w-full">
                                <Download className="mr-2 h-4 w-4" />
                                <span>Télécharger le formulaire à remplir</span>
                              </Button>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button type="button" variant="outline" size="icon">
                                      <span className="sr-only">Info</span>
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Téléchargez le formulaire, remplissez-le, puis téléchargez-le à nouveau</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              {!field.value ? (
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => handleFileUpload('applicationForm')}
                                  disabled={isUploading.applicationForm}
                                  className="w-full"
                                >
                                  {isUploading.applicationForm ? (
                                    <span>Téléchargement en cours...</span>
                                  ) : (
                                    <>
                                      <Upload className="mr-2 h-4 w-4" />
                                      <span>Télécharger le formulaire rempli</span>
                                    </>
                                  )}
                                </Button>
                              ) : (
                                <div className="flex items-center justify-between p-3 border rounded-md w-full">
                                  <span className="text-sm truncate">Document téléchargé</span>
                                  <div className="flex gap-2">
                                    <Button size="sm" variant="outline">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="text-red-500 hover:text-red-700"
                                      onClick={() => handleRemoveFile('applicationForm')}
                                    >
                                      Supprimer
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          <FormDescription>
                            Formats acceptés: PDF (max 5MB)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </form>
              </Form>
            )}
            
            {/* Step 3: Payment */}
            {currentStep === 3 && !isPaymentComplete && (
              <Form {...paymentForm}>
                <form onSubmit={paymentForm.handleSubmit(handlePaymentSubmit)} className="space-y-6">
                  <div className="rounded-md border p-4 bg-gray-50">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-medium">Frais de dossier</h3>
                        <p className="text-sm text-gray-500">Frais non-remboursables pour l'étude de votre candidature</p>
                      </div>
                      <div className="text-2xl font-bold">100 €</div>
                    </div>
                  </div>
                  
                  <FormField
                    control={paymentForm.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Méthode de paiement *</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-gray-50">
                              <RadioGroupItem value="credit_card" id="credit_card" />
                              <Label
                                htmlFor="credit_card"
                                className="flex flex-1 justify-between cursor-pointer"
                              >
                                <div className="flex items-center">
                                  <CreditCard className="mr-2 h-5 w-5 text-muted-foreground" />
                                  <span>Carte de crédit</span>
                                </div>
                                <span className="text-sm text-muted-foreground">Visa, Mastercard, etc.</span>
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-gray-50">
                              <RadioGroupItem value="paypal" id="paypal" />
                              <Label
                                htmlFor="paypal"
                                className="flex flex-1 justify-between cursor-pointer"
                              >
                                <div className="flex items-center">
                                  <CreditCardIcon className="mr-2 h-5 w-5 text-muted-foreground" />
                                  <span>PayPal</span>
                                </div>
                                <span className="text-sm text-muted-foreground">Paiement sécurisé</span>
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-gray-50">
                              <RadioGroupItem value="bank_transfer" id="bank_transfer" />
                              <Label
                                htmlFor="bank_transfer"
                                className="flex flex-1 justify-between cursor-pointer"
                              >
                                <div className="flex items-center">
                                  <Building className="mr-2 h-5 w-5 text-muted-foreground" />
                                  <span>Virement bancaire</span>
                                </div>
                                <span className="text-sm text-muted-foreground">Délai de 2-5 jours ouvrés</span>
                              </Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {paymentForm.watch('paymentMethod') === 'bank_transfer' && (
                    <div className="space-y-4">
                      <div className="rounded-md border p-4 bg-blue-50">
                        <h4 className="font-medium text-blue-800">Coordonnées bancaires</h4>
                        <div className="mt-2 text-sm space-y-1">
                          <p><strong>Titulaire :</strong> TIME UNIVERSITY</p>
                          <p><strong>IBAN :</strong> FR76 1234 5678 9123 4567 8912 345</p>
                          <p><strong>BIC/SWIFT :</strong> TIMEFRPP</p>
                          <p><strong>Référence :</strong> PRE-{formData.lastName?.toUpperCase()}-{new Date().toISOString().slice(0, 10)}</p>
                        </div>
                      </div>
                      
                      <FormField
                        control={paymentForm.control}
                        name="paymentProof"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preuve de paiement *</FormLabel>
                            <div className="flex items-center gap-4">
                              {!field.value ? (
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => handleFileUpload('paymentProof')}
                                  disabled={isUploading.paymentProof}
                                  className="w-full"
                                >
                                  {isUploading.paymentProof ? (
                                    <span>Téléchargement en cours...</span>
                                  ) : (
                                    <>
                                      <Upload className="mr-2 h-4 w-4" />
                                      <span>Télécharger la preuve de paiement</span>
                                    </>
                                  )}
                                </Button>
                              ) : (
                                <div className="flex items-center justify-between p-3 border rounded-md w-full">
                                  <span className="text-sm truncate">Document téléchargé</span>
                                  <div className="flex gap-2">
                                    <Button size="sm" variant="outline">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="text-red-500 hover:text-red-700"
                                      onClick={() => handleRemoveFile('paymentProof')}
                                    >
                                      Supprimer
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                            <FormDescription>
                              Formats acceptés: PDF, JPG, PNG (max 5MB)
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}
                </form>
              </Form>
            )}
            
            {/* Payment Success Message */}
            {currentStep === 3 && isPaymentComplete && (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">Paiement effectué avec succès!</h3>
                <p className="mt-2 text-gray-600">
                  Votre candidature est en cours de traitement. Vous allez être redirigé vers la page de confirmation.
                </p>
                <div className="mt-4">
                  <div className="animate-pulse flex justify-center">
                    <div className="h-2 w-2 bg-green-500 rounded-full mx-1"></div>
                    <div className="h-2 w-2 bg-green-500 rounded-full mx-1 animate-delay-100"></div>
                    <div className="h-2 w-2 bg-green-500 rounded-full mx-1 animate-delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          
          {/* Card Footer with Navigation Buttons */}
          <CardFooter className="flex justify-between bg-gray-50 rounded-b-lg p-6">
            {currentStep > 1 && !isPaymentComplete && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={goBack}
                className="border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            )}
            
            {currentStep === 1 && (
              <Button 
                type="button" 
                className="ml-auto bg-orange-500 hover:bg-orange-600"
                onClick={personalInfoForm.handleSubmit(handlePersonalInfoSubmit)}
              >
                Suivant
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            
            {currentStep === 2 && (
              <Button 
                type="button" 
                className="ml-auto bg-orange-500 hover:bg-orange-600"
                onClick={documentsForm.handleSubmit(handleDocumentsSubmit)}
              >
                Suivant
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            
            {currentStep === 3 && !isPaymentComplete && paymentForm.watch('paymentMethod') && (
              <Button 
                type="button" 
                className="ml-auto bg-orange-500 hover:bg-orange-600"
                onClick={() => {
                  if (paymentForm.watch('paymentMethod') === 'bank_transfer' && !paymentForm.getValues('paymentProof')) {
                    paymentForm.setError('paymentProof', {
                      type: 'manual',
                      message: 'Veuillez télécharger une preuve de paiement',
                    });
                    return;
                  }
                  
                  processPayment(paymentForm.getValues('paymentMethod') as PaymentMethod);
                }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Traitement en cours...' : 'Finaliser la candidature'}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default PreEnrollmentPage;
