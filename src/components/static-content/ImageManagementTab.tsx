
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, Trash2, RefreshCw, Eye, Plus } from 'lucide-react';
import { DriveConfig, StaticImage, UploadProgress } from '@/types/static-content';
import { toast } from 'sonner';

interface ImageManagementTabProps {
  driveConfig: DriveConfig | null;
}

const ImageManagementTab: React.FC<ImageManagementTabProps> = ({ driveConfig }) => {
  const [images, setImages] = useState<StaticImage[]>([
    {
      id: 'V0',
      url: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7',
      description: 'Image d\'accueil principale',
      filename: 'V0.png',
      uploadDate: '2024-01-15'
    },
    {
      id: 'V1',
      url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
      description: 'Image de formation en ligne',
      filename: 'V1.png',
      uploadDate: '2024-01-20'
    }
  ]);
  
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [selectedImage, setSelectedImage] = useState<StaticImage | null>(null);
  const [newDescription, setNewDescription] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Générer la liste des IDs disponibles (V0 à V400)
  const generateAvailableIds = () => {
    const usedIds = images.map(img => img.id);
    const availableIds: string[] = [];
    
    for (let i = 0; i <= 400; i++) {
      const id = `V${i}`;
      if (!usedIds.includes(id)) {
        availableIds.push(id);
      }
    }
    
    return availableIds;
  };

  const availableIds = generateAvailableIds();

  const handleFileUpload = async (file: File, imageId: string, description: string) => {
    if (!file.type.includes('png')) {
      toast.error('Seuls les fichiers PNG sont autorisés');
      return;
    }

    const progressItem: UploadProgress = {
      fileName: `${imageId}.png`,
      progress: 0,
      status: 'uploading'
    };

    setUploadProgress(prev => [...prev, progressItem]);

    try {
      // Simuler l'upload avec progression
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setUploadProgress(prev => 
          prev.map(item => 
            item.fileName === progressItem.fileName 
              ? { ...item, progress }
              : item
          )
        );
      }

      // Créer la nouvelle image
      const newImage: StaticImage = {
        id: imageId,
        url: URL.createObjectURL(file),
        description,
        filename: `${imageId}.png`,
        uploadDate: new Date().toISOString().split('T')[0]
      };

      setImages(prev => [...prev, newImage]);
      setUploadProgress(prev => 
        prev.map(item => 
          item.fileName === progressItem.fileName 
            ? { ...item, status: 'success' }
            : item
        )
      );

      toast.success(`Image ${imageId} uploadée avec succès`);
    } catch (error) {
      setUploadProgress(prev => 
        prev.map(item => 
          item.fileName === progressItem.fileName 
            ? { ...item, status: 'error', error: 'Erreur lors de l\'upload' }
            : item
        )
      );
      toast.error('Erreur lors de l\'upload de l\'image');
    }

    // Nettoyer les progressions terminées après 3 secondes
    setTimeout(() => {
      setUploadProgress(prev => 
        prev.filter(item => item.fileName !== progressItem.fileName)
      );
    }, 3000);
  };

  const deleteImage = async (imageId: string) => {
    try {
      setImages(prev => prev.filter(img => img.id !== imageId));
      toast.success(`Image ${imageId} supprimée avec succès`);
    } catch (error) {
      toast.error('Erreur lors de la suppression de l\'image');
    }
  };

  const replaceImage = (imageId: string) => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
      fileInputRef.current.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          handleFileUpload(file, imageId, images.find(img => img.id === imageId)?.description || '');
        }
      };
    }
  };

  if (!driveConfig) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Veuillez d'abord configurer la connexion Google Drive
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progression des uploads */}
      {uploadProgress.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploads en cours</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {uploadProgress.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{item.fileName}</span>
                  <span>{item.progress}%</span>
                </div>
                <Progress value={item.progress} />
                {item.status === 'error' && (
                  <p className="text-sm text-red-600">{item.error}</p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Images utilisées */}
      <Card>
        <CardHeader>
          <CardTitle>Images Utilisées ({images.length}/401)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image) => (
              <Card key={image.id} className="overflow-hidden">
                <div className="aspect-video relative">
                  <img 
                    src={image.url} 
                    alt={image.description}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-2 left-2">
                    {image.id}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm font-medium mb-2">{image.description}</p>
                  <p className="text-xs text-muted-foreground mb-3">
                    Uploadé le {image.uploadDate}
                  </p>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          Voir
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{image.id} - {image.description}</DialogTitle>
                        </DialogHeader>
                        <img src={image.url} alt={image.description} className="w-full rounded-lg" />
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => replaceImage(image.id)}
                    >
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Remplacer
                    </Button>
                    
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => deleteImage(image.id)}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ajouter de nouvelles images */}
      {availableIds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ajouter une Nouvelle Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>ID disponible</Label>
                  <select 
                    className="w-full mt-1 px-3 py-2 border rounded-md"
                    onChange={(e) => setSelectedImage({ id: e.target.value } as StaticImage)}
                  >
                    <option value="">Sélectionner un ID</option>
                    {availableIds.slice(0, 10).map(id => (
                      <option key={id} value={id}>{id}</option>
                    ))}
                  </select>
                  <p className="text-xs text-muted-foreground mt-1">
                    {availableIds.length} IDs disponibles (V0-V400)
                  </p>
                </div>

                <div>
                  <Label>Description</Label>
                  <Input
                    placeholder="Description de l'image"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && selectedImage?.id && newDescription) {
                      handleFileUpload(file, selectedImage.id, newDescription);
                      setNewDescription('');
                      setSelectedImage(null);
                    }
                  }}
                />
                
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={!selectedImage?.id || !newDescription}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter l'Image
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ImageManagementTab;
