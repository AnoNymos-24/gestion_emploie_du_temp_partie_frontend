import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Trash2, BookOpen, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Subject, CycleType } from '@/types';

// Mock data pour les classes et filières
const mockClasses = [
  { id: 'l1-info', nom: 'L1 Informatique', niveau: 1, cycle: 'Licence' as CycleType, filiere: 'Informatique' },
  { id: 'l2-info', nom: 'L2 Informatique', niveau: 2, cycle: 'Licence' as CycleType, filiere: 'Informatique' },
  { id: 'l3-info', nom: 'L3 Informatique', niveau: 3, cycle: 'Licence' as CycleType, filiere: 'Informatique' },
  { id: 'm1-info', nom: 'M1 Informatique', niveau: 1, cycle: 'Master' as CycleType, filiere: 'Informatique' },
  { id: 'm2-info', nom: 'M2 Informatique', niveau: 2, cycle: 'Master' as CycleType, filiere: 'Informatique' },
  { id: 'l1-math', nom: 'L1 Mathématiques', niveau: 1, cycle: 'Licence' as CycleType, filiere: 'Mathématiques' },
  { id: 'l2-math', nom: 'L2 Mathématiques', niveau: 2, cycle: 'Licence' as CycleType, filiere: 'Mathématiques' },
  { id: 'l3-math', nom: 'L3 Mathématiques', niveau: 3, cycle: 'Licence' as CycleType, filiere: 'Mathématiques' },
];

const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Programmation Java',
    class: 'L2 Informatique',
    cycle: 'Licence',
    filiere: 'Informatique',
    semester: 1,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Base de Données',
    class: 'L2 Informatique',
    cycle: 'Licence',
    filiere: 'Informatique',
    semester: 2,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '3',
    name: 'Algorithmes Avancés',
    class: 'M1 Informatique',
    cycle: 'Master',
    filiere: 'Informatique',
    semester: 1,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '4',
    name: 'Analyse Numérique',
    class: 'L3 Mathématiques',
    cycle: 'Licence',
    filiere: 'Mathématiques',
    semester: 2,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  }
];

const cycles: CycleType[] = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'];
const semesters = [1, 2];

const SubjectsManagementPage: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCycle, setSelectedCycle] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedSemester, setSelectedSemester] = useState<string>('all');
  const { toast } = useToast();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    cycle: '' as CycleType | '',
    filiere: '',
    semester: 1 as 1 | 2
  });

  // Get unique filieres
  const getAvailableFilieres = () => {
    return [...new Set(mockClasses.map(c => c.filiere))];
  };

  // Get classes based on selected cycle and filiere
  const getAvailableClasses = () => {
    let filteredClasses = mockClasses;
    if (formData.cycle) {
      filteredClasses = filteredClasses.filter(c => c.cycle === formData.cycle);
    }
    if (formData.filiere) {
      filteredClasses = filteredClasses.filter(c => c.filiere === formData.filiere);
    }
    return filteredClasses;
  };

  // Get classes for filters based on selected cycle
  const getFilterClasses = () => {
    if (selectedCycle === 'all') {
      return mockClasses;
    }
    return mockClasses.filter(c => c.cycle === selectedCycle);
  };

  // Filter subjects
  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         subject.class.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCycle = selectedCycle === 'all' || subject.cycle === selectedCycle;
    const matchesClass = selectedClass === 'all' || subject.class === selectedClass;
    const matchesSemester = selectedSemester === 'all' || subject.semester.toString() === selectedSemester;
    
    return matchesSearch && matchesCycle && matchesClass && matchesSemester;
  });

  // Handle cycle change in filters
  const handleCycleFilterChange = (value: string) => {
    setSelectedCycle(value);
    setSelectedClass('all'); // Reset class when cycle changes
  };

  const handleOpenDialog = (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setFormData({
        name: subject.name,
        class: subject.class,
        cycle: subject.cycle,
        filiere: subject.filiere,
        semester: subject.semester
      });
    } else {
      setEditingSubject(null);
      setFormData({
        name: '',
        class: '',
        cycle: '',
        filiere: '',
        semester: 1
      });
    }
    setIsDialogOpen(true);
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Reset dependent fields
    if (field === 'cycle') {
      setFormData(prev => ({
        ...prev,
        filiere: '',
        class: ''
      }));
    } else if (field === 'filiere') {
      setFormData(prev => ({
        ...prev,
        class: ''
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.class || !formData.cycle || !formData.filiere) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs requis.",
        variant: "destructive"
      });
      return;
    }

    const selectedClass = mockClasses.find(c => c.nom === formData.class);
    if (!selectedClass) {
      toast({
        title: "Erreur", 
        description: "Classe sélectionnée invalide.",
        variant: "destructive"
      });
      return;
    }

    const subjectData: Subject = {
      id: editingSubject ? editingSubject.id : Date.now().toString(),
      name: formData.name,
      class: formData.class,
      cycle: formData.cycle as CycleType,
      filiere: formData.filiere,
      semester: formData.semester,
      createdAt: editingSubject ? editingSubject.createdAt : new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    if (editingSubject) {
      setSubjects(prev => prev.map(s => s.id === editingSubject.id ? subjectData : s));
      toast({
        title: "Succès",
        description: "La matière a été mise à jour avec succès."
      });
    } else {
      setSubjects(prev => [...prev, subjectData]);
      toast({
        title: "Succès",
        description: "La matière a été créée avec succès."
      });
    }

    setIsDialogOpen(false);
    setEditingSubject(null);
  };

  const handleDelete = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    toast({
      title: "Succès",
      description: "La matière a été supprimée avec succès."
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCycle('all');
    setSelectedClass('all');
    setSelectedSemester('all');
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Matières</h1>
          <p className="text-muted-foreground">
            Gérez les matières par classe et semestre
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Matière
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingSubject ? 'Modifier la matière' : 'Créer une nouvelle matière'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nom de la matière *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Programmation Java"
                  required
                />
              </div>

              <div>
                <Label htmlFor="cycle">Cycle *</Label>
                <Select 
                  value={formData.cycle} 
                  onValueChange={(value) => handleInputChange('cycle', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    {cycles.map((cycle) => (
                      <SelectItem key={cycle} value={cycle}>
                        {cycle}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="filiere">Filière *</Label>
                <Select 
                  value={formData.filiere} 
                  onValueChange={(value) => handleInputChange('filiere', value)}
                  disabled={!formData.cycle}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une filière" />
                  </SelectTrigger>
                  <SelectContent>
                    {[...new Set(mockClasses.filter(c => c.cycle === formData.cycle).map(c => c.filiere))].map((filiere) => (
                      <SelectItem key={filiere} value={filiere}>
                        {filiere}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="class">Classe *</Label>
                <Select 
                  value={formData.class} 
                  onValueChange={(value) => handleInputChange('class', value)}
                  disabled={!formData.filiere}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une classe" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableClasses().map((classe) => (
                      <SelectItem key={classe.id} value={classe.nom}>
                        {classe.nom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="semester">Semestre *</Label>
                <Select 
                  value={formData.semester.toString()} 
                  onValueChange={(value) => handleInputChange('semester', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un semestre" />
                  </SelectTrigger>
                  <SelectContent>
                    {semesters.map((semester) => (
                      <SelectItem key={semester} value={semester.toString()}>
                        Semestre {semester}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">
                  {editingSubject ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Filtres de recherche
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Recherche</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Nom de matière ou classe..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="filterCycle">Cycle</Label>
              <Select value={selectedCycle} onValueChange={handleCycleFilterChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les cycles</SelectItem>
                  {cycles.map((cycle) => (
                    <SelectItem key={cycle} value={cycle}>
                      {cycle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="filterClass">Classe</Label>
              <Select 
                value={selectedClass} 
                onValueChange={setSelectedClass}
                disabled={selectedCycle === 'all'}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  {getFilterClasses().map((classe) => (
                    <SelectItem key={classe.id} value={classe.nom}>
                      {classe.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="filterSemester">Semestre</Label>
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les semestres</SelectItem>
                  {semesters.map((semester) => (
                    <SelectItem key={semester} value={semester.toString()}>
                      Semestre {semester}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-between items-center mt-4">
            <Button variant="outline" onClick={resetFilters}>
              Réinitialiser les filtres
            </Button>
            <p className="text-sm text-muted-foreground">
              {filteredSubjects.length} matière(s) trouvée(s)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Subjects List */}
      <div className="grid gap-4">
        {filteredSubjects.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune matière trouvée</h3>
              <p className="text-muted-foreground text-center">
                {subjects.length === 0 
                  ? "Commencez par créer votre première matière." 
                  : "Aucune matière ne correspond à vos critères de recherche."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredSubjects.map((subject) => (
            <Card key={subject.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{subject.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Classe: <strong>{subject.class}</strong></span>
                      <Badge variant="secondary">{subject.cycle}</Badge>
                      <Badge variant="outline">{subject.filiere}</Badge>
                      <Badge variant="outline">Semestre {subject.semester}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Créé le {new Date(subject.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenDialog(subject)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Modifier
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(subject.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default SubjectsManagementPage;