
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit, Trash2, Plus, Search, ExternalLink, Play } from 'lucide-react';
import { StaticLink } from '@/types/static-content';
import { toast } from 'sonner';

const LinkManagementTab: React.FC = () => {
  const [links, setLinks] = useState<StaticLink[]>([
    {
      id: 'L0',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      description: 'Vidéo de présentation de l\'université',
      type: 'youtube',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
      lastModified: '2024-01-15'
    },
    {
      id: 'L1',
      url: 'https://www.timeuniversity.edu/brochure.pdf',
      description: 'Brochure des formations',
      type: 'document',
      lastModified: '2024-01-20'
    },
    {
      id: 'L3',
      url: 'https://www.timeuniversity.edu',
      description: 'Site officiel de l\'université',
      type: 'website',
      lastModified: '2024-01-25'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [editingLink, setEditingLink] = useState<StaticLink | null>(null);
  const [newLinkId, setNewLinkId] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkDescription, setNewLinkDescription] = useState('');
  const [newLinkType, setNewLinkType] = useState<'youtube' | 'website' | 'document' | 'other'>('website');

  // Générer la liste des IDs disponibles (L0 à L500)
  const generateAvailableIds = () => {
    const usedIds = links.map(link => link.id);
    const availableIds: string[] = [];
    
    for (let i = 0; i <= 500; i++) {
      const id = `L${i}`;
      if (!usedIds.includes(id)) {
        availableIds.push(id);
      }
    }
    
    return availableIds;
  };

  const filteredLinks = links.filter(link =>
    link.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableIds = generateAvailableIds();

  const getYoutubeThumbnail = (url: string): string | undefined => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return videoId ? `https://img.youtube.com/vi/${videoId[1]}/mqdefault.jpg` : undefined;
  };

  const handleUpdateLink = (updatedLink: StaticLink) => {
    // Mise à jour automatique de la miniature pour YouTube
    if (updatedLink.type === 'youtube') {
      updatedLink.thumbnail = getYoutubeThumbnail(updatedLink.url);
    }

    setLinks(prev => 
      prev.map(link => 
        link.id === updatedLink.id ? updatedLink : link
      )
    );
    setEditingLink(null);
    toast.success(`Lien ${updatedLink.id} mis à jour avec succès`);
  };

  const handleDeleteLink = (linkId: string) => {
    setLinks(prev => prev.filter(link => link.id !== linkId));
    toast.success(`Lien ${linkId} supprimé avec succès`);
  };

  const handleAddLink = () => {
    if (!newLinkId || !newLinkUrl || !newLinkDescription) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    const newLink: StaticLink = {
      id: newLinkId,
      url: newLinkUrl,
      description: newLinkDescription,
      type: newLinkType,
      thumbnail: newLinkType === 'youtube' ? getYoutubeThumbnail(newLinkUrl) : undefined,
      lastModified: new Date().toISOString().split('T')[0]
    };

    setLinks(prev => [...prev, newLink]);
    setNewLinkId('');
    setNewLinkUrl('');
    setNewLinkDescription('');
    setNewLinkType('website');
    toast.success(`Lien ${newLinkId} ajouté avec succès`);
  };

  const getLinkIcon = (type: string) => {
    switch (type) {
      case 'youtube': return <Play className="h-4 w-4 text-red-600" />;
      case 'document': return <ExternalLink className="h-4 w-4 text-blue-600" />;
      default: return <ExternalLink className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'youtube': return 'bg-red-100 text-red-800';
      case 'document': return 'bg-blue-100 text-blue-800';
      case 'website': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Recherche */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher par ID, URL ou description..." 
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Statistiques */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Liens Totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{links.length}</div>
            <p className="text-xs text-muted-foreground">sur 501 disponibles</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Vidéos YouTube</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {links.filter(l => l.type === 'youtube').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {links.filter(l => l.type === 'document').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Sites Web</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {links.filter(l => l.type === 'website').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des liens */}
      <Card>
        <CardHeader>
          <CardTitle>Liens Existants ({filteredLinks.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLinks.map((link) => (
              <Card key={link.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1 min-w-0">
                    {link.thumbnail && (
                      <img 
                        src={link.thumbnail} 
                        alt="Miniature"
                        className="w-20 h-14 object-cover rounded flex-shrink-0"
                      />
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{link.id}</Badge>
                        <Badge className={getTypeColor(link.type)}>
                          {getLinkIcon(link.type)}
                          <span className="ml-1 capitalize">{link.type}</span>
                        </Badge>
                      </div>
                      <p className="text-sm font-medium mb-1">{link.description}</p>
                      <p className="text-xs text-muted-foreground truncate mb-2">
                        {link.url}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Modifié le {link.lastModified}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => window.open(link.url, '_blank')}
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Ouvrir
                    </Button>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setEditingLink(link)}
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Modifier
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Modifier le Lien {link.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Description</Label>
                            <Input
                              value={editingLink?.description || link.description}
                              onChange={(e) => setEditingLink(prev => 
                                prev ? { ...prev, description: e.target.value } : null
                              )}
                            />
                          </div>
                          <div>
                            <Label>URL</Label>
                            <Input
                              value={editingLink?.url || link.url}
                              onChange={(e) => setEditingLink(prev => 
                                prev ? { ...prev, url: e.target.value } : null
                              )}
                            />
                          </div>
                          <div>
                            <Label>Type</Label>
                            <Select
                              value={editingLink?.type || link.type}
                              onValueChange={(value: any) => setEditingLink(prev => 
                                prev ? { ...prev, type: value } : null
                              )}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="youtube">YouTube</SelectItem>
                                <SelectItem value="website">Site Web</SelectItem>
                                <SelectItem value="document">Document</SelectItem>
                                <SelectItem value="other">Autre</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button
                              onClick={() => {
                                if (editingLink) {
                                  handleUpdateLink({
                                    ...editingLink,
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
                      onClick={() => handleDeleteLink(link.id)}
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

      {/* Ajouter un nouveau lien */}
      {availableIds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un Nouveau Lien</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>ID disponible</Label>
                <select 
                  className="w-full mt-1 px-3 py-2 border rounded-md"
                  value={newLinkId}
                  onChange={(e) => setNewLinkId(e.target.value)}
                >
                  <option value="">Sélectionner un ID</option>
                  {availableIds.slice(0, 20).map(id => (
                    <option key={id} value={id}>{id}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Type</Label>
                <Select value={newLinkType} onValueChange={(value) => setNewLinkType(value as 'youtube' | 'website' | 'document' | 'other')}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="website">Site Web</SelectItem>
                    <SelectItem value="document">Document</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Input
                placeholder="Description du lien"
                value={newLinkDescription}
                onChange={(e) => setNewLinkDescription(e.target.value)}
              />
            </div>

            <div>
              <Label>URL</Label>
              <Input
                placeholder="https://..."
                value={newLinkUrl}
                onChange={(e) => setNewLinkUrl(e.target.value)}
              />
            </div>

            <Button 
              onClick={handleAddLink}
              disabled={!newLinkId || !newLinkUrl || !newLinkDescription}
            >
              <Plus className="h-4 w-4 mr-2" />
              Ajouter le Lien
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default LinkManagementTab;
