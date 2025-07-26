import React, { useState } from 'react';
import { ArrowLeft, Plus, Upload, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { AdminAccount } from '@/types/settings';

const AccountAdministrationPage = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    phone: '',
    address: '',
    nationality: '',
    carteIdentite: null as File | null,
    descriptionTache: '',
    authorization: [] as string[]
  });

  const availablePages = [
    { id: 'dashboard', name: 'Tableau de Bord', category: 'Principal' },
    { id: 'users', name: 'Utilisateurs', category: 'Gestion' },
    { id: 'academic-programs', name: 'Programmes Académiques', category: 'Académique' },
    { id: 'articles', name: 'Articles', category: 'Contenu' },
    { id: 'messages', name: 'Messages', category: 'Communication' },
    { id: 'events', name: 'Événements', category: 'Communication' },
    { id: 'timetables', name: 'Emplois du Temps', category: 'Académique' },
    { id: 'payments', name: 'Paiements', category: 'Finance' },
    { id: 'grades', name: 'Notes', category: 'Académique' },
    { id: 'attendance', name: 'Présence', category: 'Académique' },
    { id: 'website-content', name: 'Contenu du Site', category: 'Configuration' },
    { id: 'settings', name: 'Paramètres', category: 'Configuration' }
  ];

  const roleTemplates = [
    {
      name: 'Webmaster',
      description: 'Accès complet aux contenus et configurations du site',
      pages: ['dashboard', 'articles', 'events', 'website-content']
    },
    {
      name: 'Responsable Pédagogie',
      description: 'Gestion des programmes, notes et emplois du temps',
      pages: ['dashboard', 'academic-programs', 'timetables', 'grades', 'attendance']
    },
    {
      name: 'Responsable Communication',
      description: 'Gestion des messages, articles et événements',
      pages: ['dashboard', 'messages', 'articles', 'events']
    },
    {
      name: 'Responsable Finance',
      description: 'Gestion des paiements et statistiques financières',
      pages: ['dashboard', 'payments', 'users']
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({
        ...formData,
        carteIdentite: file
      });
    }
  };

  const handlePermissionChange = (pageId: string, checked: boolean) => {
    setFormData({
      ...formData,
      authorization: checked 
        ? [...formData.authorization, pageId]
        : formData.authorization.filter(id => id !== pageId)
    });
  };

  const applyRoleTemplate = (template: typeof roleTemplates[0]) => {
    setFormData({
      ...formData,
      role: template.name,
      authorization: template.pages
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.role) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }

    if (formData.authorization.length === 0) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner au moins une page autorisée",
        variant: "destructive"
      });
      return;
    }

    // Simulate API call
    toast({
      title: "Succès",
      description: "Compte administrateur créé avec succès"
    });

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      role: '',
      phone: '',
      address: '',
      nationality: '',
      carteIdentite: null,
      descriptionTache: '',
      authorization: []
    });
    setIsDialogOpen(false);
  };

  const groupedPages = availablePages.reduce((acc, page) => {
    if (!acc[page.category]) {
      acc[page.category] = [];
    }
    acc[page.category].push(page);
    return acc;
  }, {} as Record<string, typeof availablePages>);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/settings">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux paramètres
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Administration des comptes</h1>
            <p className="text-gray-600 mt-2">
              Créez et gérez les comptes d'administrateurs secondaires
            </p>
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nouveau compte administrateur
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Créer un nouveau compte administrateur</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informations personnelles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <Label htmlFor="nationality">Nationalité</Label>
                      <Input
                        id="nationality"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Adresse</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="carteIdentite">Carte d'identité (PDF/JPG/PNG)</Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id="carteIdentite"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="flex-1"
                      />
                      {formData.carteIdentite && (
                        <span className="text-sm text-green-600">
                          {formData.carteIdentite.name}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Rôle et permissions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="role">Rôle *</Label>
                    <Input
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      placeholder="ex: Webmaster, Responsable pédagogie..."
                      required
                    />
                  </div>

                  <div>
                    <Label>Modèles de rôles prédéfinis</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      {roleTemplates.map((template) => (
                        <Card key={template.name} className="cursor-pointer hover:bg-gray-50" 
                              onClick={() => applyRoleTemplate(template)}>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm">{template.name}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-xs text-gray-600">{template.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Description des tâches (optionnel)</Label>
                    <Textarea
                      name="descriptionTache"
                      value={formData.descriptionTache}
                      onChange={handleInputChange}
                      placeholder="Décrivez les responsabilités de cet administrateur..."
                    />
                  </div>

                  <div>
                    <Label>Pages autorisées *</Label>
                    <div className="space-y-4 mt-2">
                      {Object.entries(groupedPages).map(([category, pages]) => (
                        <div key={category}>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">{category}</h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {pages.map((page) => (
                              <div key={page.id} className="flex items-center space-x-2">
                                <Checkbox
                                  id={page.id}
                                  checked={formData.authorization.includes(page.id)}
                                  onCheckedChange={(checked) => 
                                    handlePermissionChange(page.id, checked as boolean)
                                  }
                                />
                                <Label htmlFor={page.id} className="text-sm">
                                  {page.name}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit">
                  Créer le compte
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">Création de comptes administrateurs</h3>
              <p className="text-blue-800 text-sm">
                Les administrateurs secondaires auront accès uniquement aux pages que vous autorisez. 
                Ils seront automatiquement redirigés vers leur première page autorisée lors de la connexion.
              </p>
            </div>
            
            <div className="bg-amber-50 p-4 rounded-lg">
              <h3 className="font-medium text-amber-900 mb-2">Sécurité</h3>
              <p className="text-amber-800 text-sm">
                Un email sera envoyé au nouvel administrateur avec ses identifiants de connexion. 
                Il devra changer son mot de passe lors de sa première connexion.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountAdministrationPage;