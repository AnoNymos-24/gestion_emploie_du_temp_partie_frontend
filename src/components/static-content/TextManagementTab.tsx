
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { StaticText } from '@/types/static-content';
import { toast } from 'sonner';

const TextManagementTab: React.FC = () => {
  const [texts, setTexts] = useState<StaticText[]>([
    {
      id: 'T0',
      content: 'Bienvenue à Time University',
      description: 'Titre principal de la page d\'accueil',
      lastModified: '2024-01-15'
    },
    {
      id: 'T1',
      content: 'Notre université offre des formations de qualité dans divers domaines...',
      description: 'Description principale de l\'établissement',
      lastModified: '2024-01-20'
    },
    {
      id: 'T5',
      content: 'Contactez-nous pour plus d\'informations',
      description: 'Texte de contact',
      lastModified: '2024-01-25'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [editingText, setEditingText] = useState<StaticText | null>(null);
  const [newTextId, setNewTextId] = useState('');
  const [newTextContent, setNewTextContent] = useState('');
  const [newTextDescription, setNewTextDescription] = useState('');

  // Générer la liste des IDs disponibles (T0 à T1000)
  const generateAvailableIds = () => {
    const usedIds = texts.map(text => text.id);
    const availableIds: string[] = [];
    
    for (let i = 0; i <= 1000; i++) {
      const id = `T${i}`;
      if (!usedIds.includes(id)) {
        availableIds.push(id);
      }
    }
    
    return availableIds;
  };

  const filteredTexts = texts.filter(text =>
    text.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    text.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    text.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableIds = generateAvailableIds();

  const handleUpdateText = (updatedText: StaticText) => {
    setTexts(prev => 
      prev.map(text => 
        text.id === updatedText.id ? updatedText : text
      )
    );
    setEditingText(null);
    toast.success(`Texte ${updatedText.id} mis à jour avec succès`);
  };

  const handleDeleteText = (textId: string) => {
    setTexts(prev => prev.filter(text => text.id !== textId));
    toast.success(`Texte ${textId} supprimé avec succès`);
  };

  const handleAddText = () => {
    if (!newTextId || !newTextContent || !newTextDescription) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    const newText: StaticText = {
      id: newTextId,
      content: newTextContent,
      description: newTextDescription,
      lastModified: new Date().toISOString().split('T')[0]
    };

    setTexts(prev => [...prev, newText]);
    setNewTextId('');
    setNewTextContent('');
    setNewTextDescription('');
    toast.success(`Texte ${newTextId} ajouté avec succès`);
  };

  return (
    <div className="space-y-6">
      {/* Recherche */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher par ID, contenu ou description..." 
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Statistiques */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Textes Utilisés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{texts.length}</div>
            <p className="text-xs text-muted-foreground">sur 1001 disponibles</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">IDs Disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{availableIds.length}</div>
            <p className="text-xs text-muted-foreground">prêts à utiliser</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Dernière Modification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-bold">
              {texts.length > 0 ? 
                Math.max(...texts.map(t => new Date(t.lastModified).getTime()))
                  .toString()
                  .slice(-8, -3) : 'Aucune'
              }
            </div>
            <p className="text-xs text-muted-foreground">il y a quelques jours</p>
          </CardContent>
        </Card>
      </div>

      {/* Liste des textes */}
      <Card>
        <CardHeader>
          <CardTitle>Textes Existants ({filteredTexts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTexts.map((text) => (
              <Card key={text.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{text.id}</Badge>
                      <span className="text-sm font-medium">{text.description}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-2">
                      {text.content}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Modifié le {text.lastModified}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setEditingText(text)}
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Modifier
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Modifier le Texte {text.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Description</Label>
                            <Input
                              value={editingText?.description || text.description}
                              onChange={(e) => setEditingText(prev => 
                                prev ? { ...prev, description: e.target.value } : null
                              )}
                            />
                          </div>
                          <div>
                            <Label>Contenu</Label>
                            <Textarea
                              rows={6}
                              value={editingText?.content || text.content}
                              onChange={(e) => setEditingText(prev => 
                                prev ? { ...prev, content: e.target.value } : null
                              )}
                            />
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button
                              onClick={() => {
                                if (editingText) {
                                  handleUpdateText({
                                    ...editingText,
                                    lastModified: new Date().toISOString().split('T')[0]
                                  });
                                }
                              }}
                            >
                              Sauvegarder
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDeleteText(text.id)}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ajouter un nouveau texte */}
      {availableIds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un Nouveau Texte</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>ID disponible</Label>
                <select 
                  className="w-full mt-1 px-3 py-2 border rounded-md"
                  value={newTextId}
                  onChange={(e) => setNewTextId(e.target.value)}
                >
                  <option value="">Sélectionner un ID</option>
                  {availableIds.slice(0, 20).map(id => (
                    <option key={id} value={id}>{id}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Description du texte"
                  value={newTextDescription}
                  onChange={(e) => setNewTextDescription(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label>Contenu</Label>
              <Textarea
                rows={4}
                placeholder="Contenu du texte"
                value={newTextContent}
                onChange={(e) => setNewTextContent(e.target.value)}
              />
            </div>

            <Button 
              onClick={handleAddText}
              disabled={!newTextId || !newTextContent || !newTextDescription}
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter le Texte
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TextManagementTab;
