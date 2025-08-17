import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Settings, DollarSign, Users, MessageSquare, Plus, Trash2, Save } from 'lucide-react';

const FinanceSettingsPage: React.FC = () => {
  const [selectedCurrency, setSelectedCurrency] = useState('XOF');
  const [isLocalStudent, setIsLocalStudent] = useState(true);

  const currencies = [
    { value: 'XOF', label: 'Franc CFA (XOF)', symbol: 'FCFA' },
    { value: 'EUR', label: 'Euro (EUR)', symbol: '€' },
    { value: 'USD', label: 'Dollar américain (USD)', symbol: '$' }
  ];

  const academicFees = [
    { id: 1, cycle: 'Licence', type: 'Frais de scolarité', localAmount: 500000, internationalAmount: 750000 },
    { id: 2, cycle: 'Licence', type: 'Frais d\'inscription', localAmount: 150000, internationalAmount: 200000 },
    { id: 3, cycle: 'Master', type: 'Frais de scolarité', localAmount: 800000, internationalAmount: 1200000 },
    { id: 4, cycle: 'Master', type: 'Frais d\'inscription', localAmount: 200000, internationalAmount: 300000 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Paramètres financiers</h1>
          <p className="text-muted-foreground">
            Configuration des frais, devises et paramètres comptables
          </p>
        </div>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Sauvegarder les modifications
        </Button>
      </div>

      <Tabs defaultValue="fees" className="space-y-4">
        <TabsList>
          <TabsTrigger value="fees">Frais académiques</TabsTrigger>
          <TabsTrigger value="currency">Multi-devise</TabsTrigger>
          <TabsTrigger value="accounting">Plan comptable</TabsTrigger>
          <TabsTrigger value="messaging">Messagerie</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
        </TabsList>

        <TabsContent value="fees" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Configuration des frais académiques
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Type d'étudiant</h3>
                  <p className="text-sm text-muted-foreground">Sélectionnez le type pour voir les tarifs correspondants</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Label htmlFor="student-type">Local</Label>
                  <Switch 
                    id="student-type" 
                    checked={!isLocalStudent}
                    onCheckedChange={(checked) => setIsLocalStudent(!checked)}
                  />
                  <Label htmlFor="student-type">International</Label>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Frais par cycle et filière</h3>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter des frais
                  </Button>
                </div>

                <div className="space-y-3">
                  {academicFees.map((fee) => (
                    <div key={fee.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{fee.type}</div>
                        <div className="text-sm text-muted-foreground">
                          <Badge variant="outline">{fee.cycle}</Badge>
                        </div>
                      </div>
                      <div className="text-right mr-4">
                        <div className="font-bold">
                          {(isLocalStudent ? fee.localAmount : fee.internationalAmount).toLocaleString()} FCFA
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {isLocalStudent ? 'Tarif local' : 'Tarif international'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">Modifier</Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Bourses et remises</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="scholarship">Bourse d'excellence (%)</Label>
                    <Input id="scholarship" type="number" placeholder="50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="family-discount">Remise famille nombreuse (%)</Label>
                    <Input id="family-discount" type="number" placeholder="10" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="currency" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuration multi-devise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="primary-currency">Devise principale</Label>
                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une devise" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency.value} value={currency.value}>
                          {currency.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Taux de change actuels</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>1 EUR =</span>
                      <span>655.96 FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span>1 USD =</span>
                      <span>606.50 FCFA</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-2 w-full">
                    Mettre à jour les taux
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Plan comptable paramétrable</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Comptes principaux</h3>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un compte
                </Button>
              </div>

              <div className="space-y-2">
                {[
                  { code: '7011', name: 'Frais de scolarité - Licence', type: 'Produit' },
                  { code: '7012', name: 'Frais de scolarité - Master', type: 'Produit' },
                  { code: '7021', name: 'Frais d\'inscription', type: 'Produit' },
                  { code: '6011', name: 'Salaires enseignants', type: 'Charge' },
                  { code: '6012', name: 'Charges sociales', type: 'Charge' }
                ].map((account, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{account.code} - {account.name}</div>
                      <Badge variant="outline">{account.type}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">Modifier</Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messaging" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Paramétrage de la messagerie
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="payment-confirmation">Message de confirmation de paiement</Label>
                  <Textarea 
                    id="payment-confirmation"
                    placeholder="Bonjour {nom}, nous confirmons la réception de votre paiement de {montant} le {date}. Reçu: {numero_recu}"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment-reminder">Rappel d'échéance</Label>
                  <Textarea 
                    id="payment-reminder"
                    placeholder="Bonjour {nom}, nous vous rappelons que votre paiement de {montant} est dû le {date_echeance}."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment-overdue">Relance pour retard de paiement</Label>
                  <Textarea 
                    id="payment-overdue"
                    placeholder="Bonjour {nom}, votre paiement de {montant} était dû le {date_echeance}. Veuillez régulariser votre situation."
                    rows={3}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Variables disponibles</h3>
                <div className="grid gap-2 md:grid-cols-2 text-sm">
                  <div className="space-y-1">
                    <div><code>{'{nom}'}</code> - Nom de l'étudiant</div>
                    <div><code>{'{montant}'}</code> - Montant du paiement</div>
                    <div><code>{'{date}'}</code> - Date du paiement</div>
                  </div>
                  <div className="space-y-1">
                    <div><code>{'{numero_recu}'}</code> - Numéro du reçu</div>
                    <div><code>{'{date_echeance}'}</code> - Date d'échéance</div>
                    <div><code>{'{reste_du}'}</code> - Montant restant dû</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sécurité et traçabilité</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Journal d'activité complet</h3>
                    <p className="text-sm text-muted-foreground">Enregistrer toutes les actions utilisateurs</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Versioning des écritures critiques</h3>
                    <p className="text-sm text-muted-foreground">Historisation des modifications importantes</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Validation double pour suppressions</h3>
                    <p className="text-sm text-muted-foreground">Demander confirmation pour les suppressions</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Dernières activités</h3>
                <div className="space-y-2">
                  {[
                    { user: 'Admin Principal', action: 'Modification frais de scolarité Licence', time: '17/01/2025 15:30' },
                    { user: 'Caissier 1', action: 'Enregistrement paiement #P-2025-0156', time: '17/01/2025 14:45' },
                    { user: 'Admin Principal', action: 'Configuration taux de change EUR', time: '17/01/2025 09:15' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{activity.action}</div>
                        <div className="text-sm text-muted-foreground">Par: {activity.user}</div>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinanceSettingsPage;