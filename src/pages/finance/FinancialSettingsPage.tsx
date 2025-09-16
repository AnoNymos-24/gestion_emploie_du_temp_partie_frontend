import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Plus, Settings, Trash2, Edit } from 'lucide-react';
import { FeeDefinition, TransactionType } from '@/types';

const FinancialSettingsPage = () => {
  const [isNewFeeOpen, setIsNewFeeOpen] = useState(false);
  const [isNewTypeOpen, setIsNewTypeOpen] = useState(false);

  const [feeDefinitions] = useState<FeeDefinition[]>([
    {
      id: "1",
      code: "L1_INFO_LOCAL",
      libelle: "Frais L1 Informatique - Étudiant local",
      cycle: "Licence",
      filiere: "Informatique",
      amountLocal: 1200,
      amountInternational: 2400,
      currency: "TND",
      academicYear: "2023-2024"
    },
    {
      id: "2",
      code: "M1_GC_LOCAL",
      libelle: "Frais M1 Génie Civil - Étudiant local",
      cycle: "Master",
      filiere: "Génie Civil",
      amountLocal: 1500,
      amountInternational: 3000,
      currency: "TND",
      academicYear: "2023-2024"
    }
  ]);

  const [transactionTypes] = useState<TransactionType[]>([
    {
      id: "1",
      libelle: "Frais académiques",
      accountCode: "701001",
      defaultDirection: "encaissement",
      isDefault: true
    },
    {
      id: "2",
      libelle: "Frais d'inscription",
      accountCode: "701002",
      defaultDirection: "encaissement",
      isDefault: true
    },
    {
      id: "3",
      libelle: "Fournitures bureau",
      accountCode: "606001",
      defaultDirection: "decaissement",
      isDefault: false
    }
  ]);

  const feeColumns = [
    {
      header: "Code",
      accessorKey: "code" as any
    },
    {
      header: "Libellé", 
      accessorKey: "libelle" as any
    },
    {
      header: "Cycle",
      accessorKey: "cycle" as any
    },
    {
      header: "Filière",
      accessorKey: "filiere" as any
    },
    {
      header: "Montant Local",
      accessorKey: "amountLocal" as any,
      cell: (item: FeeDefinition) => `${item.amountLocal} ${item.currency}`
    },
    {
      header: "Montant International",
      accessorKey: "amountInternational" as any,
      cell: (item: FeeDefinition) => `${item.amountInternational} ${item.currency}`
    },
    {
      header: "Année",
      accessorKey: "academicYear" as any
    },
    {
      header: "Actions",
      accessorKey: "actions" as any,
      cell: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const typeColumns = [
    {
      header: "Libellé",
      accessorKey: "libelle" as any
    },
    {
      header: "Code comptable",
      accessorKey: "accountCode" as any
    },
    {
      header: "Direction",
      accessorKey: "defaultDirection" as any,
      cell: (item: TransactionType) => (
        <Badge variant={item.defaultDirection === 'encaissement' ? 'default' : 'secondary'}>
          {item.defaultDirection}
        </Badge>
      )
    },
    {
      header: "Par défaut",
      accessorKey: "isDefault" as any,
      cell: (item: TransactionType) => (
        item.isDefault ? <Badge variant="outline">Défaut</Badge> : null
      )
    },
    {
      header: "Actions",
      accessorKey: "actions" as any,
      cell: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Paramétrage Financier</h1>
          <p className="text-muted-foreground">
            Configuration des barèmes, frais et règles financières
          </p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Paramètres généraux
        </Button>
      </div>

      <Tabs defaultValue="fees" className="space-y-4">
        <TabsList>
          <TabsTrigger value="fees">Barèmes de frais</TabsTrigger>
          <TabsTrigger value="types">Types de transaction</TabsTrigger>
          <TabsTrigger value="payment_plans">Plans de paiement</TabsTrigger>
          <TabsTrigger value="currencies">Devises</TabsTrigger>
          <TabsTrigger value="accounts">Plan comptable</TabsTrigger>
        </TabsList>

        <TabsContent value="fees" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Barèmes de frais annuels</CardTitle>
                <CardDescription>
                  Configuration des frais par cycle et filière
                </CardDescription>
              </div>
              <Dialog open={isNewFeeOpen} onOpenChange={setIsNewFeeOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau barème
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Créer un nouveau barème</DialogTitle>
                    <DialogDescription>
                      Définir les frais pour un cycle et une filière
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Code</Label>
                      <Input placeholder="Ex: L1_INFO_LOCAL" />
                    </div>
                    <div className="space-y-2">
                      <Label>Libellé</Label>
                      <Input placeholder="Description du barème" />
                    </div>
                    <div className="space-y-2">
                      <Label>Cycle</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner le cycle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Licence">Licence</SelectItem>
                          <SelectItem value="Master">Master</SelectItem>
                          <SelectItem value="Ingénierie">Ingénierie</SelectItem>
                          <SelectItem value="Doctorat">Doctorat</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Filière</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner la filière" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Informatique">Informatique</SelectItem>
                          <SelectItem value="Génie Civil">Génie Civil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Montant étudiant local</Label>
                      <Input type="number" placeholder="1200" />
                    </div>
                    <div className="space-y-2">
                      <Label>Montant étudiant international</Label>
                      <Input type="number" placeholder="2400" />
                    </div>
                    <div className="space-y-2">
                      <Label>Devise</Label>
                      <Select defaultValue="TND">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TND">TND</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Année académique</Label>
                      <Select defaultValue="2023-2024">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2023-2024">2023-2024</SelectItem>
                          <SelectItem value="2024-2025">2024-2025</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" onClick={() => setIsNewFeeOpen(false)}>
                      Annuler
                    </Button>
                    <Button>Créer</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <DataTable
                data={feeDefinitions}
                columns={feeColumns}
                searchable={true}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="types" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Types de transaction</CardTitle>
                <CardDescription>
                  Types d'encaissement et décaissement avec codes comptables
                </CardDescription>
              </div>
              <Dialog open={isNewTypeOpen} onOpenChange={setIsNewTypeOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau type
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Créer un type de transaction</DialogTitle>
                    <DialogDescription>
                      Définir un nouveau type avec son code comptable
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Libellé</Label>
                      <Input placeholder="Ex: Frais de laboratoire" />
                    </div>
                    <div className="space-y-2">
                      <Label>Code comptable</Label>
                      <Input placeholder="Ex: 701003" />
                    </div>
                    <div className="space-y-2">
                      <Label>Direction par défaut</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="encaissement">Encaissement</SelectItem>
                          <SelectItem value="decaissement">Décaissement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" onClick={() => setIsNewTypeOpen(false)}>
                      Annuler
                    </Button>
                    <Button>Créer</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <DataTable
                data={transactionTypes}
                columns={typeColumns}
                searchable={true}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment_plans" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Plans de paiement</CardTitle>
              <CardDescription>
                Configuration des tranches et échéances de paiement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Première tranche (%)</Label>
                    <Input type="number" defaultValue="30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Deuxième tranche (%)</Label>
                    <Input type="number" defaultValue="40" />
                  </div>
                  <div className="space-y-2">
                    <Label>Troisième tranche (%)</Label>
                    <Input type="number" defaultValue="30" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Échéance 1</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inscription">À l'inscription</SelectItem>
                        <SelectItem value="debut_cours">Début des cours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Échéance 2</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mi_semestre">Mi-semestre</SelectItem>
                        <SelectItem value="30_jours">30 jours après début</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Échéance 3</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="avant_session">Avant session d'examen</SelectItem>
                        <SelectItem value="60_jours">60 jours après début</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button>Sauvegarder le plan de paiement</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="currencies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des devises</CardTitle>
              <CardDescription>
                Configuration des devises et taux de change
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Devise par défaut</Label>
                  <Select defaultValue="TND">
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TND">Dinar Tunisien (TND)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="USD">Dollar US (USD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Taux EUR/TND</Label>
                    <Input type="number" step="0.001" defaultValue="3.250" />
                  </div>
                  <div className="space-y-2">
                    <Label>Taux USD/TND</Label>
                    <Input type="number" step="0.001" defaultValue="3.100" />
                  </div>
                </div>
                <Button>Mettre à jour les taux</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Plan comptable</CardTitle>
              <CardDescription>
                Codes comptables disponibles pour les transactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Comptes de produits</h4>
                    <div className="space-y-1 text-sm">
                      <div>701001 - Frais académiques</div>
                      <div>701002 - Frais d'inscription</div>
                      <div>701003 - Frais de laboratoire</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Comptes de charges</h4>
                    <div className="space-y-1 text-sm">
                      <div>606001 - Fournitures bureau</div>
                      <div>606002 - Matériel informatique</div>
                      <div>611001 - Frais de transport</div>
                    </div>
                  </div>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un compte
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinancialSettingsPage;