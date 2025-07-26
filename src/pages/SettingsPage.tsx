import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Building2, Settings } from 'lucide-react';

const SettingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Si on est sur la page principale des paramètres, afficher les onglets
  const isMainSettingsPage = location.pathname === '/settings';

  if (!isMainSettingsPage) {
    return <Outlet />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-gray-600 mt-2">
            Gérez les paramètres de compte, d'établissement et de la plateforme
          </p>
        </div>
      </div>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Compte
          </TabsTrigger>
          <TabsTrigger value="establishment" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Établissement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => navigate('/settings/account/manage')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Manager compte
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Modifiez vos informations personnelles et paramètres de compte administrateur principal.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => navigate('/settings/account/administration')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Administration des comptes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Créez et gérez les comptes d'administrateurs secondaires avec leurs permissions.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => navigate('/settings/account/list')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Liste des comptes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Consultez tous les comptes administrateurs et gérez leurs accès.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="establishment" className="space-y-6">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate('/settings/establishment')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Paramètres d'établissement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Configurez les informations générales, le logo, les couleurs et le type d'établissement.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;