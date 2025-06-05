
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Video, Link as LinkIcon, Download, Search, BookOpen, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'document' | 'video' | 'link';
  url: string;
  filename?: string;
  size?: number;
  subject: string;
  subjectCode: string;
  teacher: string;
  uploadDate: string;
  downloads: number;
  isNew: boolean;
}

const mockResources: Resource[] = [
  {
    id: '1',
    title: 'Cours Analyse Mathématique - Chapitre 5',
    description: 'Les intégrales définies et leurs applications',
    type: 'document',
    url: '/documents/math-analyse-ch5.pdf',
    filename: 'math-analyse-ch5.pdf',
    size: 2048576, // 2MB
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    teacher: 'Prof. Diallo',
    uploadDate: '2024-05-25T10:00:00Z',
    downloads: 42,
    isNew: true
  },
  {
    id: '2',
    title: 'TP Optique - Mode d\'emploi',
    description: 'Instructions pour le TP sur les lentilles convergentes',
    type: 'document',
    url: '/documents/tp-optique.pdf',
    filename: 'tp-optique.pdf',
    size: 1536000, // 1.5MB
    subject: 'Physique',
    subjectCode: 'PHYS201',
    teacher: 'Prof. Keita',
    uploadDate: '2024-05-20T14:30:00Z',
    downloads: 28,
    isNew: false
  },
  {
    id: '3',
    title: 'Vidéo explicative - Réactions chimiques',
    description: 'Démonstration des réactions acide-base',
    type: 'video',
    url: 'https://example.com/video/reactions-chimiques',
    subject: 'Chimie',
    subjectCode: 'CHEM201',
    teacher: 'Prof. Coulibaly',
    uploadDate: '2024-05-18T09:15:00Z',
    downloads: 35,
    isNew: true
  },
  {
    id: '4',
    title: 'Exercices Java - Collection et Héritage',
    description: 'Série d\'exercices pratiques avec corrections',
    type: 'document',
    url: '/documents/exercices-java.pdf',
    filename: 'exercices-java.pdf',
    size: 1024000, // 1MB
    subject: 'Informatique',
    subjectCode: 'INFO201',
    teacher: 'Prof. Traore',
    uploadDate: '2024-05-15T16:45:00Z',
    downloads: 67,
    isNew: false
  },
  {
    id: '5',
    title: 'Documentation API Rest',
    description: 'Guide complet pour l\'utilisation des API Rest',
    type: 'link',
    url: 'https://restapi-guide.example.com',
    subject: 'Informatique',
    subjectCode: 'INFO201',
    teacher: 'Prof. Traore',
    uploadDate: '2024-05-12T11:20:00Z',
    downloads: 23,
    isNew: false
  },
  {
    id: '6',
    title: 'Corrections TD Mathématiques',
    description: 'Corrections détaillées des exercices du TD n°3',
    type: 'document',
    url: '/documents/corrections-td3-math.pdf',
    filename: 'corrections-td3-math.pdf',
    size: 512000, // 512KB
    subject: 'Mathématiques',
    subjectCode: 'MATH201',
    teacher: 'Prof. Diallo',
    uploadDate: '2024-05-10T08:30:00Z',
    downloads: 89,
    isNew: false
  }
];

const StudentResourcesPage: React.FC = () => {
  const [resources] = useState<Resource[]>(mockResources);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <FileText className="h-4 w-4 text-blue-500" />;
      case 'video':
        return <Video className="h-4 w-4 text-red-500" />;
      case 'link':
        return <LinkIcon className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'document':
        return 'Document';
      case 'video':
        return 'Vidéo';
      case 'link':
        return 'Lien';
      default:
        return type;
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const downloadResource = (resource: Resource) => {
    console.log(`Téléchargement de: ${resource.title}`);
    // Simulation du téléchargement
    if (resource.type === 'link') {
      window.open(resource.url, '_blank');
    } else {
      // Simuler le téléchargement d'un fichier
      console.log(`Downloading file: ${resource.url}`);
    }
  };

  // Filtrer les ressources
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || resource.subject === selectedSubject;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesSubject && matchesType;
  });

  // Grouper par matière
  const resourcesBySubject = filteredResources.reduce((acc, resource) => {
    if (!acc[resource.subject]) {
      acc[resource.subject] = [];
    }
    acc[resource.subject].push(resource);
    return acc;
  }, {} as Record<string, Resource[]>);

  const uniqueSubjects = [...new Set(resources.map(r => r.subject))];
  const newResourcesCount = resources.filter(r => r.isNew).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Ressources Pédagogiques</h1>
          <p className="text-muted-foreground">
            Accédez aux supports de cours et documents partagés par vos enseignants
          </p>
        </div>
        {newResourcesCount > 0 && (
          <Badge variant="default" className="text-sm">
            {newResourcesCount} nouveau{newResourcesCount > 1 ? 'x' : ''}
          </Badge>
        )}
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total ressources</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resources.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nouvelles</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{newResourcesCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resources.filter(r => r.type === 'document').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vidéos</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resources.filter(r => r.type === 'video').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher des ressources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Toutes les matières" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les matières</SelectItem>
            {uniqueSubjects.map((subject) => (
              <SelectItem key={subject} value={subject}>
                {subject}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Tous les types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les types</SelectItem>
            <SelectItem value="document">Documents</SelectItem>
            <SelectItem value="video">Vidéos</SelectItem>
            <SelectItem value="link">Liens</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Ressources groupées par matière */}
      <div className="space-y-6">
        {Object.entries(resourcesBySubject).map(([subject, subjectResources]) => (
          <Card key={subject}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{subject}</span>
                <Badge variant="secondary">
                  {subjectResources.length} ressource{subjectResources.length > 1 ? 's' : ''}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {subjectResources.map((resource) => (
                  <Card key={resource.id} className="border hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getResourceIcon(resource.type)}
                          <Badge variant="outline" className="text-xs">
                            {getTypeLabel(resource.type)}
                          </Badge>
                          {resource.isNew && (
                            <Badge variant="default" className="text-xs">
                              Nouveau
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => downloadResource(resource)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <h3 className="font-semibold mb-2 line-clamp-2">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {resource.description}
                      </p>
                      
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Enseignant:</span>
                          <span className="font-medium">{resource.teacher}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date:</span>
                          <span>{format(new Date(resource.uploadDate), 'PPP', { locale: fr })}</span>
                        </div>
                        {resource.size && (
                          <div className="flex justify-between">
                            <span>Taille:</span>
                            <span>{formatFileSize(resource.size)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Téléchargements:</span>
                          <span>{resource.downloads}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Aucune ressource trouvée pour cette recherche</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentResourcesPage;
