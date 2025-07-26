import React, { useState } from 'react';
import { ArrowLeft, Upload, Save, RotateCcw, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { EstablishmentSettings } from '@/types/settings';

const EstablishmentSettingsPage = () => {
  const [settings, setSettings] = useState<EstablishmentSettings>({
    id: '1',
    name: 'TIME UNIVERSITY',
    devise: 'Excellence et Innovation',
    logo: '/logo.png',
    primaryColor: '#2563eb',
    secondaryColor: '#1e40af',
    type: 'Université',
    country: 'Sénégal',
    address: 'Avenue Bourguiba, Dakar, Sénégal',
    phone: '+221 33 123 45 67',
    email: 'contact@timeuniversity.com',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-07-26T10:30:00Z'
  });

  const [logo, setLogo] = useState<File | null>(null);
  const [previewLogo, setPreviewLogo] = useState<string>(settings.logo || '');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setSettings({
      ...settings,
      [name]: value
    });
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value
    });
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewLogo(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API call
    setSettings({
      ...settings,
      updatedAt: new Date().toISOString()
    });

    toast({
      title: "Succès",
      description: "Paramètres d'établissement mis à jour avec succès"
    });
  };

  const handleReset = () => {
    // Reset to default values
    setSettings({
      ...settings,
      name: 'TIME UNIVERSITY',
      devise: 'Excellence et Innovation',
      primaryColor: '#2563eb',
      secondaryColor: '#1e40af',
      type: 'Université'
    });
    setPreviewLogo(settings.logo || '');
    setLogo(null);

    toast({
      title: "Réinitialisation",
      description: "Paramètres réinitialisés aux valeurs par défaut"
    });
  };

  const handleExportConfig = () => {
    const config = {
      ...settings,
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(config, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `time-university-config-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Export réussi",
      description: "Configuration exportée avec succès"
    });
  };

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
            <h1 className="text-3xl font-bold text-gray-900">Paramètres d'établissement</h1>
            <p className="text-gray-600 mt-2">
              Configurez les informations générales de votre établissement
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportConfig}>
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Réinitialiser
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informations générales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Nom de l'établissement</Label>
              <Input
                id="name"
                name="name"
                value={settings.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="devise">Devise de l'établissement</Label>
              <Input
                id="devise"
                name="devise"
                value={settings.devise}
                onChange={handleInputChange}
                placeholder="ex: Excellence et Innovation"
              />
            </div>

            <div>
              <Label htmlFor="type">Type d'établissement</Label>
              <Select 
                value={settings.type} 
                onValueChange={(value) => handleSelectChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Université">Université</SelectItem>
                  <SelectItem value="Lycée">Lycée</SelectItem>
                  <SelectItem value="Collège">Collège</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 mt-1">
                La sélection modifie la logique métier de la plateforme
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Logo et identité visuelle</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="logo">Logo de l'établissement</Label>
              <div className="flex items-center gap-6 mt-2">
                {previewLogo && (
                  <div className="h-20 w-20 border rounded-lg overflow-hidden bg-gray-100">
                    <img 
                      src={previewLogo} 
                      alt="Logo" 
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="logo" className="cursor-pointer">
                    <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                      <Upload className="h-4 w-4" />
                      Changer le logo
                    </div>
                  </Label>
                  <Input
                    id="logo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoChange}
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    PNG ou SVG recommandé. Taille optimale: 200x80px
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="primaryColor">Couleur principale</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Input
                    id="primaryColor"
                    name="primaryColor"
                    type="color"
                    value={settings.primaryColor}
                    onChange={handleColorChange}
                    className="w-16 h-10 rounded border"
                  />
                  <Input
                    value={settings.primaryColor}
                    onChange={handleColorChange}
                    name="primaryColor"
                    placeholder="#2563eb"
                    className="flex-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="secondaryColor">Couleur secondaire</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Input
                    id="secondaryColor"
                    name="secondaryColor"
                    type="color"
                    value={settings.secondaryColor}
                    onChange={handleColorChange}
                    className="w-16 h-10 rounded border"
                  />
                  <Input
                    value={settings.secondaryColor}
                    onChange={handleColorChange}
                    name="secondaryColor"
                    placeholder="#1e40af"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Aperçu des couleurs</h4>
              <div className="flex gap-4">
                <div 
                  className="h-16 w-24 rounded-lg shadow-sm border"
                  style={{ backgroundColor: settings.primaryColor }}
                />
                <div 
                  className="h-16 w-24 rounded-lg shadow-sm border"
                  style={{ backgroundColor: settings.secondaryColor }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coordonnées</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="country">Pays</Label>
              <Input
                id="country"
                name="country"
                value={settings.country}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="address">Adresse complète</Label>
              <Textarea
                id="address"
                name="address"
                value={settings.address}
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
                  value={settings.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email de contact</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={settings.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Sauvegarder les modifications
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EstablishmentSettingsPage;