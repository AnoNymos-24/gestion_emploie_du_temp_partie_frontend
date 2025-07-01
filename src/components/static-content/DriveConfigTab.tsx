
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Save, TestTube, CheckCircle, AlertTriangle } from 'lucide-react';
import { DriveConfig } from '@/types/static-content';
import { toast } from 'sonner';

interface DriveConfigTabProps {
  config: DriveConfig | null;
  onConfigSave: (config: DriveConfig) => void;
}

const DriveConfigTab: React.FC<DriveConfigTabProps> = ({ config, onConfigSave }) => {
  const [formData, setFormData] = useState<Partial<DriveConfig>>(config || {});
  const [serviceAccountFile, setServiceAccountFile] = useState<File | null>(null);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'none' | 'success' | 'error'>('none');

  const handleInputChange = (field: keyof DriveConfig, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/json') {
      setServiceAccountFile(file);
      setFormData(prev => ({
        ...prev,
        service_account_path: file.name
      }));
    } else {
      toast.error('Veuillez sélectionner un fichier JSON valide');
    }
  };

  const testConnection = async () => {
    if (!formData.client_id || !formData.client_secret || !serviceAccountFile) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setIsTestingConnection(true);
    
    try {
      // Simuler le test de connexion Google Drive
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulation aléatoire de succès/échec pour la démo
      if (Math.random() > 0.3) {
        setConnectionStatus('success');
        toast.success('Connexion Google Drive réussie !');
      } else {
        throw new Error('Échec de la connexion');
      }
    } catch (error) {
      setConnectionStatus('error');
      toast.error('Erreur lors du test de connexion. Vérifiez vos paramètres.');
    } finally {
      setIsTestingConnection(false);
    }
  };

  const saveConfiguration = () => {
    if (!formData.client_id || !formData.client_secret || !serviceAccountFile || !formData.target_folder_id) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const newConfig: DriveConfig = {
      id: formData.id || Date.now().toString(),
      client_id: formData.client_id,
      client_secret: formData.client_secret,
      service_account_path: formData.service_account_path || '',
      target_folder_id: formData.target_folder_id || ''
    };

    onConfigSave(newConfig);
    toast.success('Configuration Google Drive sauvegardée avec succès !');
  };

  return (
    <div className="space-y-6">
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Cette configuration est nécessaire pour permettre le stockage des images sur Google Drive.
          Assurez-vous d'avoir les permissions appropriées sur le dossier cible.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Configuration Google Drive API</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client_id">Client ID *</Label>
              <Input
                id="client_id"
                type="text"
                placeholder="Votre Client ID Google"
                value={formData.client_id || ''}
                onChange={(e) => handleInputChange('client_id', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="client_secret">Client Secret *</Label>
              <Input
                id="client_secret"
                type="password"
                placeholder="Votre Client Secret Google"
                value={formData.client_secret || ''}
                onChange={(e) => handleInputChange('client_secret', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service_account">Fichier Service Account (JSON) *</Label>
            <div className="flex items-center gap-2">
              <Input
                id="service_account"
                type="file"
                accept=".json"
                onChange={handleFileUpload}
              />
              <Upload className="h-4 w-4 text-muted-foreground" />
            </div>
            {serviceAccountFile && (
              <p className="text-sm text-muted-foreground">
                Fichier sélectionné: {serviceAccountFile.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="target_folder_id">ID du Dossier Cible *</Label>
            <Input
              id="target_folder_id"
              type="text"
              placeholder="ID du dossier Google Drive pour stocker les images"
              value={formData.target_folder_id || ''}
              onChange={(e) => handleInputChange('target_folder_id', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-4">
        <Button
          onClick={testConnection}
          disabled={isTestingConnection}
          variant="outline"
        >
          <TestTube className="h-4 w-4 mr-2" />
          {isTestingConnection ? 'Test en cours...' : 'Tester la Connexion'}
        </Button>

        <Button onClick={saveConfiguration} disabled={connectionStatus !== 'success'}>
          <Save className="h-4 w-4 mr-2" />
          Sauvegarder la Configuration
        </Button>

        {connectionStatus === 'success' && (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-1" />
            <span className="text-sm">Connexion réussie</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DriveConfigTab;
