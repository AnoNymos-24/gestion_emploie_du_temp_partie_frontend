import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Pencil, Search, Filter, Book, Clock, Users, FileText, GraduationCap } from 'lucide-react';

// Interface pour les programmes de matières
interface SubjectProgram {
  id: string;
  name: string;
  description: string;
  subject: string;
  totalHours: number;
  semester: 'S1' | 'S2' | 'Annuel';
  class: string;
  cycle: 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat';
  resourcesCount: number;
  createdAt: string;
  updatedAt: string;
}

const AcademicProgramsPage: React.FC = () => {
  const [programs, setPrograms] = useState<SubjectProgram[]>([
    {
      id: '1',
      name: 'Algèbre Linéaire Avancée',
      description: 'Programme complet d\'algèbre linéaire couvrant les espaces vectoriels, transformations linéaires et applications.',
      subject: 'Mathématiques',
      totalHours: 60,
      semester: 'S1',
      class: 'L2 Mathématiques',
      cycle: 'Licence',
      resourcesCount: 12,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Analyse des Systèmes',
      description: 'Étude des systèmes complexes et méthodes d\'analyse pour l\'ingénierie.',
      subject: 'Informatique',
      totalHours: 45,
      semester: 'S2',
      class: 'M1 Informatique',
      cycle: 'Master',
      resourcesCount: 8,
      createdAt: '2024-01-20',
      updatedAt: '2024-01-20'
    }
  ]);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<SubjectProgram | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterSemester, setFilterSemester] = useState<string>('all');
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    subject: '',
    totalHours: 0,
    semester: 'S1' as 'S1' | 'S2' | 'Annuel',
    class: '',
    cycle: 'Licence' as 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat'
  });
  
  const { toast } = useToast();

  // Données pour les filtres
  const subjects = ['Mathématiques', 'Informatique', 'Physique', 'Chimie', 'Biologie', 'Économie', 'Droit'];
  const classes = ['L1 Mathématiques', 'L2 Mathématiques', 'L3 Mathématiques', 'M1 Informatique', 'M2 Informatique'];
  const semesters = ['S1', 'S2', 'Annuel'];
  const cycles = ['Licence', 'Master', 'Prépas', 'Ingénierie', 'Doctorat'];

  // Filtrage des programmes
  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         program.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         program.class.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = filterClass === 'all' || program.class === filterClass;
    const matchesSubject = filterSubject === 'all' || program.subject === filterSubject;
    const matchesSemester = filterSemester === 'all' || program.semester === filterSemester;
    
    return matchesSearch && matchesClass && matchesSubject && matchesSemester;
  });

  const handleOpenDialog = (program?: SubjectProgram) => {
    if (program) {
      setSelectedProgram(program);
      setFormData({
        name: program.name,
        description: program.description,
        subject: program.subject,
        totalHours: program.totalHours,
        semester: program.semester,
        class: program.class,
        cycle: program.cycle
      });
    } else {
      setSelectedProgram(null);
      setFormData({
        name: '',
        description: '',
        subject: '',
        totalHours: 0,
        semester: 'S1',
        class: '',
        cycle: 'Licence'
      });
    }
    setIsDialogOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'totalHours' ? parseInt(value) || 0 : value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.name || !formData.subject || !formData.class || formData.totalHours <= 0) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    if (selectedProgram) {
      // Mise à jour
      const updatedPrograms = programs.map((program) =>
        program.id === selectedProgram.id
          ? { 
              ...program, 
              ...formData,
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : program
      );
      setPrograms(updatedPrograms);
      toast({
        title: "Programme mis à jour",
        description: `${formData.name} a été mis à jour avec succès.`,
      });
    } else {
      // Création
      const newProgram: SubjectProgram = {
        id: `${programs.length + 1}`,
        ...formData,
        resourcesCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setPrograms([...programs, newProgram]);
      toast({
        title: "Programme créé",
        description: `${formData.name} a été créé avec succès.`,
      });
    }

    setIsDialogOpen(false);
  };

  const resetFilters = () => {
    setFilterClass('all');
    setFilterSubject('all');
    setFilterSemester('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Programmes de Matières</h1>
          <p className="text-muted-foreground">
            Gestion des plans de cours et programmes pédagogiques par matière
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Programme
        </Button>
      </div>

      {/* Filtres et Recherche */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtres et Recherche
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom, matière ou classe..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" onClick={resetFilters}>
              Réinitialiser
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Classe</Label>
              <Select value={filterClass} onValueChange={setFilterClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les classes</SelectItem>
                  {classes.map(cls => (
                    <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Matière</Label>
              <Select value={filterSubject} onValueChange={setFilterSubject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les matières</SelectItem>
                  {subjects.map(subject => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Semestre</Label>
              <Select value={filterSemester} onValueChange={setFilterSemester}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les semestres</SelectItem>
                  {semesters.map(semester => (
                    <SelectItem key={semester} value={semester}>{semester}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des programmes */}
      <div className="grid gap-6">
        {filteredPrograms.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun programme trouvé</h3>
              <p className="text-muted-foreground">
                {programs.length === 0 
                  ? "Créez votre premier programme de matière"
                  : "Aucun programme ne correspond à vos critères de recherche"
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredPrograms.map((program) => (
            <Card key={program.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{program.name}</h3>
                      <Badge variant="secondary">{program.subject}</Badge>
                      <Badge variant="outline">{program.semester}</Badge>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{program.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{program.class}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{program.totalHours}h</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>{program.resourcesCount} ressources</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Book className="h-4 w-4 text-muted-foreground" />
                        <span>{program.cycle}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenDialog(program)}
                  >
                    <Pencil className="h-4 w-4 mr-2" />
                    Modifier
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Dialog de création/édition */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selectedProgram ? "Modifier le Programme" : "Nouveau Programme de Matière"}
            </DialogTitle>
            <DialogDescription>
              {selectedProgram
                ? "Modifiez les détails du programme de matière."
                : "Créez un nouveau programme de matière avec plan de cours."}
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nom du Programme *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ex: Algèbre Linéaire Avancée"
                />
              </div>
              <div>
                <Label htmlFor="subject">Matière *</Label>
                <Select value={formData.subject} onValueChange={(value) => handleSelectChange('subject', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une matière" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description détaillée du programme..."
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="totalHours">Nombre d'heures *</Label>
                <Input
                  id="totalHours"
                  name="totalHours"
                  type="number"
                  value={formData.totalHours}
                  onChange={handleInputChange}
                  placeholder="60"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor="semester">Semestre *</Label>
                <Select value={formData.semester} onValueChange={(value) => handleSelectChange('semester', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {semesters.map(semester => (
                      <SelectItem key={semester} value={semester}>{semester}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="cycle">Cycle *</Label>
                <Select value={formData.cycle} onValueChange={(value) => handleSelectChange('cycle', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cycles.map(cycle => (
                      <SelectItem key={cycle} value={cycle}>{cycle}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="class">Classe concernée *</Label>
              <Input
                id="class"
                name="class"
                value={formData.class}
                onChange={handleInputChange}
                placeholder="Ex: L2 Mathématiques"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSubmit}>
              {selectedProgram ? "Mettre à jour" : "Créer le programme"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AcademicProgramsPage;