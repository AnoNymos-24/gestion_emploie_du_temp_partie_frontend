
import React, { useState } from 'react';
import { Plus, Calendar, Clock, Users, BookOpen, Edit, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Assignment } from '@/types';
import { useToast } from '@/hooks/use-toast';

const mockAssignments: Assignment[] = [
  {
    id: '1',
    type: 'homework',
    title: 'Analyse de fonctions',
    description: 'Exercices chapitre 5 pages 120-125',
    subject: 'Mathématiques',
    class: 'L2 Mathématiques',
    classId: 'l2-math',
    className: 'L2 Mathématiques',
    dueDate: '2024-12-10',
    createdAt: '2024-12-01T10:00:00Z',
    teacherId: 'teacher-1',
    teacherName: 'Prof. Martin',
    status: 'active'
  },
  {
    id: '2',
    type: 'tp',
    title: 'TP Programmation Web',
    description: 'Création d\'une application React avec hooks',
    subject: 'Informatique',
    class: 'L3 Informatique',
    classId: 'l3-info',
    className: 'L3 Informatique',
    dueDate: '2024-12-08',
    createdAt: '2024-12-01T14:00:00Z',
    teacherId: 'teacher-1',
    teacherName: 'Prof. Martin',
    status: 'active'
  }
];

const TeacherPlanningPage: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    type: 'homework' as Assignment['type'],
    title: '',
    description: '',
    subject: '',
    classId: '',
    dueDate: ''
  });

  const classes = [
    { id: 'l2-math', name: 'L2 Mathématiques', subject: 'Mathématiques' },
    { id: 'l3-info', name: 'L3 Informatique', subject: 'Informatique' },
    { id: 'l1-physics', name: 'L1 Physique', subject: 'Physique' }
  ];

  const getTypeLabel = (type: Assignment['type']) => {
    switch (type) {
      case 'homework': return 'Devoir';
      case 'td': return 'TD';
      case 'tp': return 'TP';
      case 'makeup': return 'Rattrapage';
      default: return type;
    }
  };

  const getTypeColor = (type: Assignment['type']) => {
    switch (type) {
      case 'homework': return 'bg-blue-500';
      case 'td': return 'bg-green-500';
      case 'tp': return 'bg-orange-500';
      case 'makeup': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredAssignments = selectedType === 'all' 
    ? assignments 
    : assignments.filter(a => a.type === selectedType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.subject || !formData.classId || !formData.dueDate) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    const selectedClass = classes.find(c => c.id === formData.classId);
    
    const newAssignment: Assignment = {
      id: `assignment-${Date.now()}`,
      ...formData,
      class: selectedClass?.name || '',
      className: selectedClass?.name || '',
      createdAt: new Date().toISOString(),
      teacherId: 'teacher-1',
      teacherName: 'Prof. Martin',
      status: 'active'
    };

    if (editingAssignment) {
      setAssignments(prev => prev.map(a => a.id === editingAssignment.id ? { ...newAssignment, id: editingAssignment.id } : a));
      toast({
        title: "Succès",
        description: "L'activité a été modifiée avec succès."
      });
    } else {
      setAssignments(prev => [...prev, newAssignment]);
      toast({
        title: "Succès",
        description: "Nouvelle activité créée avec succès."
      });
    }

    setIsDialogOpen(false);
    setEditingAssignment(null);
    setFormData({
      type: 'homework',
      title: '',
      description: '',
      subject: '',
      classId: '',
      dueDate: ''
    });
  };

  const handleEdit = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setFormData({
      type: assignment.type,
      title: assignment.title,
      description: assignment.description,
      subject: assignment.subject,
      classId: assignment.classId,
      dueDate: assignment.dueDate.split('T')[0]
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
    toast({
      title: "Succès",
      description: "L'activité a été supprimée."
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Planification</h1>
          <p className="text-gray-600">
            Gérez vos devoirs, TD, TP et rattrapages
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle activité
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingAssignment ? 'Modifier l\'activité' : 'Nouvelle activité'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type d'activité</Label>
                  <Select value={formData.type} onValueChange={(value: Assignment['type']) => setFormData({...formData, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="homework">Devoir</SelectItem>
                      <SelectItem value="td">Travaux Dirigés</SelectItem>
                      <SelectItem value="tp">Travaux Pratiques</SelectItem>
                      <SelectItem value="makeup">Rattrapage</SelectItem>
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
                  placeholder="Titre de l'activité"
                />
              </div>
              
              <div>
                <Label htmlFor="subject">Matière</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  placeholder="Matière"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Description détaillée"
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="dueDate">Date limite</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingAssignment ? 'Modifier' : 'Créer'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtres */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedType} onValueChange={setSelectedType}>
            <TabsList>
              <TabsTrigger value="all">Tout</TabsTrigger>
              <TabsTrigger value="homework">Devoirs</TabsTrigger>
              <TabsTrigger value="td">TD</TabsTrigger>
              <TabsTrigger value="tp">TP</TabsTrigger>
              <TabsTrigger value="makeup">Rattrapages</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Liste des activités */}
      <div className="grid gap-4">
        {filteredAssignments.map((assignment) => (
          <Card key={assignment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={`${getTypeColor(assignment.type)} text-white`}>
                      {getTypeLabel(assignment.type)}
                    </Badge>
                    <Badge variant="outline">
                      {assignment.className}
                    </Badge>
                    <Badge variant="secondary">
                      {assignment.subject}
                    </Badge>
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">{assignment.title}</h3>
                  <p className="text-gray-600 mb-3">{assignment.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Échéance: {new Date(assignment.dueDate).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>Créé le {new Date(assignment.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(assignment)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(assignment.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredAssignments.length === 0 && (
          <Card>
            <CardContent className="flex items-center justify-center h-32">
              <p className="text-gray-500">Aucune activité trouvée</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TeacherPlanningPage;
