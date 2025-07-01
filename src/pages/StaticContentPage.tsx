
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DriveConfigTab from '@/components/static-content/DriveConfigTab';
import ImageManagementTab from '@/components/static-content/ImageManagementTab';
import TextManagementTab from '@/components/static-content/TextManagementTab';
import LinkManagementTab from '@/components/static-content/LinkManagementTab';
import { DriveConfig } from '@/types/static-content';

const StaticContentPage: React.FC = () => {
  const [driveConfig, setDriveConfig] = useState<DriveConfig | null>(null);
  const [activeTab, setActiveTab] = useState('drive-config');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Contenu Statique</h1>
        <p className="text-muted-foreground">
          Gérez les images, textes et liens du site vitrine de l'établissement
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gestion du Contenu Statique</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="drive-config">Configuration Drive</TabsTrigger>
              <TabsTrigger value="images" disabled={!driveConfig}>
                Gestion des Images
              </TabsTrigger>
              <TabsTrigger value="texts">Gestion des Textes</TabsTrigger>
              <TabsTrigger value="links">Gestion des Liens</TabsTrigger>
            </TabsList>

            <TabsContent value="drive-config" className="mt-6">
              <DriveConfigTab 
                config={driveConfig}
                onConfigSave={setDriveConfig}
              />
            </TabsContent>

            <TabsContent value="images" className="mt-6">
              <ImageManagementTab driveConfig={driveConfig} />
            </TabsContent>

            <TabsContent value="texts" className="mt-6">
              <TextManagementTab />
            </TabsContent>

            <TabsContent value="links" className="mt-6">
              <LinkManagementTab />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default StaticContentPage;
