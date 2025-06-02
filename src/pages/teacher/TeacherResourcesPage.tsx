
import React, { useState } from 'react';
import { Plus, FileText, Link as LinkIcon, Video, Download, Trash2, Edit, Upload } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { TeacherResource } from '@/types/messaging';
import { useToast } from '@/hooks/use-toast';

const mockResources: TeacherResource[] = [
  {
    id: '1',
    title: 'Cours sur les fonctions',
    description: 'Document PDF avec exercices corrigés',
    type: 'document',
    url: '/documents/cours-fonctions.pdf',
    filename: 'cours-fonctions.pdf',
    size: 2500000,
    subject: 'Mathématiques',
    classId: 'l2-math',
    className: 'L2 Mathématiques',
    teacherId: 'teacher-1',
    createdAt: '2024-11-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Tutoriel React Hooks',
    description: 'Vidéo explicative sur l\'utilisation des hooks React',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=example',
    subject: 'Informatique',
    classId: 'l3-info',
    className: 'L3 Informatique',
    teacherId: 'teacher-1',
    createdAt: '2024-11-20T14:00:00Z'
  }
];

const TeacherResourcesPage: React.FC = () => {
  const [resources, setResources] = useState<TeacherResource[]>(mockResources);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<TeacherResource | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'document' as TeacherResource['type'],
    url: '',
    subject: '',
    classId: '',
    file: null as File | null
  });

  const classes = [
    { id: 'l2-math', name: 'L2 Mathématiques', subject: 'Mathématiques' },
    { id: 'l3-info', name: 'L3 Informatique', subject: 'Informatique' },
    { id: 'l1-physics', name: 'L1 Physique', subject: 'Physique' }
  ];

  const getTypeIcon = (type: TeacherResource['type']) => {
    switch (type) {
      case 'document': return <FileText className="h-5 w-5" />;
      case 'link': return <LinkIcon className="h-5 w-5" />;
      case 'video': return <Video className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: TeacherResource['type']) => {
    switch (type) {
      case 'document': return 'bg-blue-500';
      case 'link': return 'bg-green-500';
      case 'video': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.classId || (!formData.url && !formData.file)) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    const selectedClass = classes.find(c => c.id === formData.classId);
    
    const newResource: TeacherResource = {
      id: `resource-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      type: formData.type,
      url: formData.file ? URL.createObjectURL(formData.file) : formData.url,
      filename: formData.file?.name,
      size: formData.file?.size,
      subject: formData.subject || selectedClass?.subject || '',
      classId: formData.classId,
      className: selectedClass?.name || '',
      teacherId: 'teacher-1',
      createdAt: new Date().toISOString()
    };

    if (editingResource) {
      setResources(prev => prev.map(r => r.id === editingResource.id ? { ...newResource, id: editingResource.id } : r));
      toast({
        title: "Succès",
        description: "La ressource a été modifiée avec succès."
      });
    } else {
      setResources(prev => [...prev, newResource]);
      toast({
        title: "Succès",
        description: "Nouvelle ressource ajoutée avec succès."
      });
    }

    setIsDialogOpen(false);
    setEditingResource(null);
    setFormData({
      title: '',
      description: '',
      type: 'document',
      url: '',
      subject: '',
      classId: '',
      file: null
    });
  };

  const handleEdit = (resource: TeacherResource) => {
    setEditingResource(resource);
    setFormData({
      title: resource.title,
      description: resource.description,
      type: resource.type,
      url: resource.url,
      subject: resource.subject,
      classId: resource.classId,
      file: null
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setResources(prev => prev.filter(r => r.id !== id));
    toast({
      title: "Succès",
      description: "La ressource a été supprimée."
    });
  };

  const groupedResources = resources.reduce((acc, resource) => {
    const key = resource.className;
    if (!acc[key]) acc[key] = [];
    acc[key].push(resource);
    return acc;
  }, {} as Record<string, TeacherResource[]>);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ressources Pédagogiques</h1>
          <p className="text-gray-600">
            Gérez les ressources de vos classes
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Ajouter une ressource
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingResource ? 'Modifier la ressource' : 'Nouvelle ressource'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type de ressource</Label>
                  <Select value={formData.type} onValueChange={(value: TeacherResource['type']) => setFormData({...formData, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="document">Document</SelectItem>
                      <SelectItem value="link">Lien web</SelectItem>
                      <SelectItem value="video">Vidéo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="class">Classe</Label>
                  <Select value={formData.classId} onValueChange={(value) => {
                    const selectedClass = classes.find(c => c.id === value);
                    setFormData({
                      ...formData, 
                      classId: value,
                      subject: selectedClass?.subject || ''
                    });
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une classe" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map(cls => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="title">Titre</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Titre de la ressource"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Description de la ressource"
                  rows={3}
                />
              </div>
              
              {formData.type === 'document' ? (
                <div>
                  <Label htmlFor="file">Fichier</Label>
                  <Input
                    id="file"
                    type="file"
                    onChange={(e) => setFormData({...formData, file: e.target.files?.[0] || null})}
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                  />
                </div>
              ) : (
                <div>
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                    placeholder="https://..."
                  />
                </div>
              )}
              
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingResource ? 'Modifier' : 'Ajouter'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Ressources par classe */}
      <div className="space-y-6">
        {Object.entries(groupedResources).map(([className, classResources]) => (
          <Card key={className}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                {className}
                <Badge variant="secondary" className="ml-2">
                  {classResources.length} ressource{classResources.length > 1 ? 's' : ''}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {classResources.map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`p-2 rounded-lg ${getTypeColor(resource.type)} text-white`}>
                        {getTypeIcon(resource.type)}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-lg">{resource.title}</h4>
                        <p className="text-gray-600 text-sm mb-2">{resource.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <Badge variant="outline">{resource.subject}</Badge>
                          {resource.size && (
                            <span>{formatFileSize(resource.size)}</span>
                          )}
                          <span>Ajouté le {new Date(resource.createdAt).toLocaleDateString('fr-FR')}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                          <Download className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(resource)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(resource.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {Object.keys(groupedResources).length === 0 && (
          <Card>
            <CardContent className="flex items-center justify-center h-32">
              <p className="text-gray-500">Aucune ressource disponible</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TeacherResourcesPage;
