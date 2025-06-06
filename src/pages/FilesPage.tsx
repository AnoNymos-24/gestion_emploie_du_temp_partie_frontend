
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/ui/data-table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  File, 
  FileText, 
  Upload, 
  Trash, 
  Edit, 
  Download,
  Image,
  Video,
  Link as LinkIcon
} from 'lucide-react';
import { toast } from 'sonner';

interface PlatformFile {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'word' | 'video' | 'link';
  size: number;
  url: string;
  category: 'pedagogical' | 'administrative' | 'other';
  classAssociated?: string;
  uploadDate: string;
  uploadedBy: string;
}

const mockFiles: PlatformFile[] = [
  {
    id: '1',
    name: 'Cours Mathématiques L1.pdf',
    type: 'pdf',
    size: 2048000,
    url: '/files/math-l1.pdf',
    category: 'pedagogical',
    classAssociated: 'L1 Informatique',
    uploadDate: '2024-01-15',
    uploadedBy: 'Prof. Martin'
  },
  {
    id: '2',
    name: 'Règlement intérieur.docx',
    type: 'word',
    size: 512000,
    url: '/files/reglement.docx',
    category: 'administrative',
    uploadDate: '2024-01-10',
    uploadedBy: 'Admin'
  },
  {
    id: '3',
    name: 'Logo université.png',
    type: 'image',
    size: 256000,
    url: '/images/logo.png',
    category: 'other',
    uploadDate: '2024-01-05',
    uploadedBy: 'Admin'
  },
  {
    id: '4',
    name: 'Présentation projet.mp4',
    type: 'video',
    size: 15728640,
    url: '/videos/presentation.mp4',
    category: 'pedagogical',
    classAssociated: 'M1 Génie Logiciel',
    uploadDate: '2024-01-20',
    uploadedBy: 'Prof. Dubois'
  }
];

const FilesPage: React.FC = () => {
  const [files, setFiles] = useState<PlatformFile[]>(mockFiles);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const filteredFiles = files.filter(file => {
    const matchesCategory = selectedCategory === 'all' || file.category === selectedCategory;
    const matchesType = selectedType === 'all' || file.type === selectedType;
    const matchesSearch = searchQuery === '' || 
      file.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesType && matchesSearch;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="h-4 w-4" />;
      case 'pdf': return <FileText className="h-4 w-4" />;
      case 'word': return <FileText className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'link': return <LinkIcon className="h-4 w-4" />;
      default: return <File className="h-4 w-4" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'pedagogical': return 'Pédagogique';
      case 'administrative': return 'Administratif';
      case 'other': return 'Autre';
      default: return category;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pedagogical': return 'bg-blue-100 text-blue-800';
      case 'administrative': return 'bg-green-100 text-green-800';
      case 'other': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDeleteFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
    toast.success('Fichier supprimé');
  };

  const handleDownloadFile = (file: PlatformFile) => {
    console.log(`Téléchargement de ${file.name}`);
    toast.success(`Téléchargement de ${file.name} en cours...`);
  };

  const handleReplaceFile = (fileId: string) => {
    console.log(`Remplacement du fichier ${fileId}`);
    toast.success('Fonctionnalité de remplacement à implémenter');
  };

  const columns = [
    {
      header: 'Fichier',
      accessorKey: 'name' as keyof PlatformFile,
      cell: (file: PlatformFile) => (
        <div className="flex items-center gap-3">
          {getFileIcon(file.type)}
          <div>
            <div className="font-medium">{file.name}</div>
            <div className="text-sm text-muted-foreground">
              {formatFileSize(file.size)}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Type',
      accessorKey: 'type' as keyof PlatformFile,
      cell: (file: PlatformFile) => (
        <Badge variant="outline">{file.type.toUpperCase()}</Badge>
      )
    },
    {
      header: 'Catégorie',
      accessorKey: 'category' as keyof PlatformFile,
      cell: (file: PlatformFile) => (
        <div>
          <Badge className={getCategoryColor(file.category)}>
            {getCategoryLabel(file.category)}
          </Badge>
          {file.classAssociated && (
            <div className="text-sm text-muted-foreground mt-1">
              {file.classAssociated}
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Téléchargé par',
      accessorKey: 'uploadedBy' as keyof PlatformFile,
    },
    {
      header: 'Date',
      accessorKey: 'uploadDate' as keyof PlatformFile,
      cell: (file: PlatformFile) => 
        new Date(file.uploadDate).toLocaleDateString('fr-FR')
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof PlatformFile,
      cell: (file: PlatformFile) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDownloadFile(file)}
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleReplaceFile(file.id)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-red-500 hover:text-red-700"
            onClick={() => handleDeleteFile(file.id)}
          >
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const categoryStats = {
    pedagogical: files.filter(f => f.category === 'pedagogical').length,
    administrative: files.filter(f => f.category === 'administrative').length,
    other: files.filter(f => f.category === 'other').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Fichiers</h1>
          <p className="text-muted-foreground">
            Gérez tous les fichiers de la plateforme par catégorie
          </p>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Uploader un fichier
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Uploader un nouveau fichier</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Sélectionner un fichier
                </label>
                <Input type="file" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Catégorie
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pedagogical">Document pédagogique</SelectItem>
                    <SelectItem value="administrative">Document administratif</SelectItem>
                    <SelectItem value="other">Autre document</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => {
                setIsUploadOpen(false);
                toast.success('Fichier uploadé avec succès');
              }}>
                Uploader
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Fichiers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{files.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pédagogiques</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {categoryStats.pedagogical}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Administratifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {categoryStats.administrative}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Autres</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">
              {categoryStats.other}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et liste des fichiers */}
      <Card>
        <CardHeader>
          <CardTitle>Fichiers de la plateforme</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrer par catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                <SelectItem value="pedagogical">Pédagogiques</SelectItem>
                <SelectItem value="administrative">Administratifs</SelectItem>
                <SelectItem value="other">Autres</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrer par type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="image">Images</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="word">Word</SelectItem>
                <SelectItem value="video">Vidéos</SelectItem>
                <SelectItem value="link">Liens</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="relative flex-1">
              <Input 
                placeholder="Rechercher un fichier..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <DataTable 
            columns={columns} 
            data={filteredFiles}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default FilesPage;
