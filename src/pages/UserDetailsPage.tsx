
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Flag, 
  Calendar, 
  GraduationCap, 
  School, 
  BookOpen, 
  Users, 
  UserCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Role, User } from '@/types';
import { generateMockUsers } from '@/data/mockData';

const UserDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // In a real app, this would be an API call
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const mockUsers = generateMockUsers(30);
      const foundUser = mockUsers.find((u) => u.id === id);
      
      if (foundUser) {
        setUser(foundUser);
      }
      
      setLoading(false);
    }, 500);
  }, [id]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-2">Chargement des informations...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold">Utilisateur non trouvé</h2>
        <p className="mt-2 text-muted-foreground">L'utilisateur demandé n'existe pas ou a été supprimé.</p>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => navigate('/users')}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour à la liste des utilisateurs
        </Button>
      </div>
    );
  }
  
  // Format user role for display
  const getRoleLabel = (role: Role) => {
    switch (role) {
      case 'admin': return 'Administrateur';
      case 'teacher': return 'Enseignant';
      case 'student': return 'Étudiant';
      case 'parent': return 'Parent';
      default: return role;
    }
  };
  
  // Get role-specific color for badges
  const getRoleColor = (role: Role) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'teacher': return 'bg-blue-100 text-blue-800';
      case 'student': return 'bg-green-100 text-green-800';
      case 'parent': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get avatar fallback initials
  const getInitials = () => {
    return `${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}`;
  };
  
  // Mock attendance data for students
  const attendanceData = {
    present: 85,
    absent: 10,
    late: 5
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/users')}
            className="mr-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
          <h1 className="text-2xl font-bold">Dossier Utilisateur</h1>
        </div>
        
        <Button 
          variant="outline"
          onClick={() => navigate(`/users/edit/${user.id}`)}
        >
          <Edit className="mr-2 h-4 w-4" />
          Modifier
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-lg bg-primary/10 text-primary">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-xl">
              {user.firstName} {user.lastName}
            </CardTitle>
            <div className="flex justify-center mt-2">
              <Badge className={getRoleColor(user.role)}>
                {getRoleLabel(user.role)}
              </Badge>
              {user.isBlocked && (
                <Badge variant="destructive" className="ml-2">
                  Bloqué
                </Badge>
              )}
            </div>
            {user.role === 'student' && user.studentCode && (
              <CardDescription className="mt-2">
                Code étudiant: <span className="font-mono font-medium">{user.studentCode}</span>
              </CardDescription>
            )}
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">{user.phone}</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                <span className="text-sm">{user.address}</span>
              </div>
              <div className="flex items-center">
                <Flag className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">{user.nationality}</span>
              </div>
              
              {user.role === 'student' && user.dateOfBirth && (
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">Né(e) le {new Date(user.dateOfBirth).toLocaleDateString()}</span>
                </div>
              )}
            </div>
            
            <Separator className="my-4" />
            
            {/* Role-specific information */}
            {user.role === 'student' && (
              <div className="space-y-4">
                <h3 className="font-medium">Informations académiques</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Cycle: {user.cycle}</span>
                  </div>
                  <div className="flex items-center">
                    <School className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Filière: {user.filiere}</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Classe: {user.classe}</span>
                  </div>
                </div>
              </div>
            )}
            
            {user.role === 'parent' && (
              <div className="space-y-4">
                <h3 className="font-medium">Informations parentales</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Lien de parenté: {user.relationshipType}</span>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Enfants associés:</h4>
                    {user.childrenIds && user.childrenIds.length > 0 ? (
                      <ul className="space-y-1 pl-6 list-disc">
                        {user.childrenIds.map((childId, index) => (
                          <li key={index}>{childId}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">Aucun enfant associé</p>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {user.role === 'teacher' && (
              <div className="space-y-4">
                <h3 className="font-medium">Informations d'enseignement</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">Matières enseignées:</h4>
                    {user.taughtSubjects && user.taughtSubjects.length > 0 ? (
                      <ul className="space-y-1 pl-6 list-disc">
                        {user.taughtSubjects.map((subject, index) => (
                          <li key={index}>{subject}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">Aucune matière assignée</p>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Classes assignées:</h4>
                    {user.assignedClasses && user.assignedClasses.length > 0 ? (
                      <ul className="space-y-1 pl-6 list-disc">
                        {user.assignedClasses.map((classe, index) => (
                          <li key={index}>{classe}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">Aucune classe assignée</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          
          <CardFooter>
            <small className="text-muted-foreground">
              Utilisateur créé le {new Date(user.createdAt).toLocaleDateString()}
            </small>
          </CardFooter>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Information complète</CardTitle>
            <CardDescription>
              Dossier complet de {user.firstName} {user.lastName}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="general">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="general">Général</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                {user.role === 'student' && (
                  <TabsTrigger value="statistics">Statistiques</TabsTrigger>
                )}
                {user.role !== 'student' && (
                  <TabsTrigger value="activity">Activité</TabsTrigger>
                )}
              </TabsList>
              
              <TabsContent value="general" className="space-y-6 pt-4">
                <div>
                  <h3 className="text-lg font-medium mb-4">Informations personnelles</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Prénom</p>
                      <p>{user.firstName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Nom</p>
                      <p>{user.lastName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Email</p>
                      <p>{user.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
                      <p>{user.phone}</p>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <p className="text-sm font-medium text-muted-foreground">Adresse</p>
                      <p>{user.address}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Nationalité</p>
                      <p>{user.nationality}</p>
                    </div>
                    {user.role === 'student' && user.dateOfBirth && (
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Date de naissance</p>
                        <p>{new Date(user.dateOfBirth).toLocaleDateString()}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                {user.role === 'student' && (
                  <div>
                    <h3 className="text-lg font-medium mb-4">Informations académiques</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Code étudiant</p>
                        <p className="font-mono">{user.studentCode || 'Non assigné'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Cycle</p>
                        <p>{user.cycle}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Filière</p>
                        <p>{user.filiere}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Classe</p>
                        <p>{user.classe}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {user.role === 'parent' && (
                  <div>
                    <h3 className="text-lg font-medium mb-4">Informations parentales</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Lien de parenté</p>
                        <p>{user.relationshipType}</p>
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <p className="text-sm font-medium text-muted-foreground">Enfants associés</p>
                        {user.childrenIds && user.childrenIds.length > 0 ? (
                          <ul className="mt-2 space-y-2">
                            {user.childrenIds.map((childId, index) => (
                              <li key={index} className="flex items-center">
                                <Badge variant="outline" className="mr-2">
                                  {index + 1}
                                </Badge>
                                {childId}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-muted-foreground">Aucun enfant associé</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                
                {user.role === 'teacher' && (
                  <div>
                    <h3 className="text-lg font-medium mb-4">Informations d'enseignement</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Matières enseignées</p>
                        {user.taughtSubjects && user.taughtSubjects.length > 0 ? (
                          <ul className="mt-2 space-y-2">
                            {user.taughtSubjects.map((subject, index) => (
                              <li key={index} className="flex items-center">
                                <Badge variant="outline" className="mr-2">
                                  {index + 1}
                                </Badge>
                                {subject}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-muted-foreground">Aucune matière assignée</p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">Classes assignées</p>
                        {user.assignedClasses && user.assignedClasses.length > 0 ? (
                          <ul className="mt-2 space-y-2">
                            {user.assignedClasses.map((classe, index) => (
                              <li key={index} className="flex items-center">
                                <Badge variant="outline" className="mr-2">
                                  {index + 1}
                                </Badge>
                                {classe}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-muted-foreground">Aucune classe assignée</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="documents" className="space-y-6 pt-4">
                <h3 className="text-lg font-medium mb-4">Documents administratifs</h3>
                
                <div className="space-y-4">
                  {user.role === 'student' && (
                    <>
                      <div className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <p className="font-medium">Dernier diplôme</p>
                          <p className="text-sm text-muted-foreground">Format: PDF</p>
                        </div>
                        {user.documents?.diploma ? (
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Télécharger
                          </Button>
                        ) : (
                          <Badge variant="outline">Non disponible</Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <p className="font-medium">Pièce d'identité</p>
                          <p className="text-sm text-muted-foreground">Format: PDF/JPG/PNG</p>
                        </div>
                        {user.documents?.identityDocument ? (
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Télécharger
                          </Button>
                        ) : (
                          <Badge variant="outline">Non disponible</Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <p className="font-medium">Document d'inscription signé</p>
                          <p className="text-sm text-muted-foreground">Format: PDF</p>
                        </div>
                        {user.documents?.registrationForm ? (
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Télécharger
                          </Button>
                        ) : (
                          <Badge variant="outline">Non disponible</Badge>
                        )}
                      </div>
                      
                      {user.documents?.transcripts && user.documents.transcripts.length > 0 && (
                        <div className="space-y-2">
                          <p className="font-medium">Relevés de notes</p>
                          {user.documents.transcripts.map((transcript, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border rounded-md">
                              <div>
                                <p>Relevé #{index + 1}</p>
                                <p className="text-sm text-muted-foreground">Format: PDF</p>
                              </div>
                              <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Télécharger
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                  
                  {(user.role !== 'student' || !user.documents) && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Aucun document disponible pour cet utilisateur.</p>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              {user.role === 'student' && (
                <TabsContent value="statistics" className="space-y-6 pt-4">
                  <h3 className="text-lg font-medium mb-4">Statistiques de présence</h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Présence</p>
                        <p className="text-sm font-medium text-green-600">{attendanceData.present}%</p>
                      </div>
                      <Progress value={attendanceData.present} className="h-2 bg-gray-200" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Absence</p>
                        <p className="text-sm font-medium text-red-600">{attendanceData.absent}%</p>
                      </div>
                      <Progress value={attendanceData.absent} className="h-2 bg-gray-200" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Retard</p>
                        <p className="text-sm font-medium text-amber-600">{attendanceData.late}%</p>
                      </div>
                      <Progress value={attendanceData.late} className="h-2 bg-gray-200" />
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 border rounded-md bg-blue-50">
                    <div className="flex">
                      <UserCheck className="h-6 w-6 text-blue-600 mr-2" />
                      <div>
                        <h4 className="font-medium text-blue-800">Statistiques de présence</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          Ces statistiques sont calculées sur la base des 3 derniers mois d'activité.
                          Un taux de présence élevé est un indicateur important de la réussite académique.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}
              
              {user.role !== 'student' && (
                <TabsContent value="activity" className="space-y-6 pt-4">
                  <h3 className="text-lg font-medium mb-4">Journal d'activité</h3>
                  
                  <div className="relative pl-6 border-l space-y-6">
                    <div className="relative">
                      <div className="absolute -left-9 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">aujourd'hui à 09:45</p>
                        <p className="font-medium">Connexion au système</p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute -left-9 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">hier à 14:15</p>
                        <p className="font-medium">Modification du profil</p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute -left-9 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">15/03/2023 à 11:30</p>
                        <p className="font-medium">Création du compte</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDetailsPage;
