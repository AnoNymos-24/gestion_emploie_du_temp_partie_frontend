import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Search, MessageSquare, Mail, Phone, User, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const TrackingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Suivi & Communication</h1>
          <p className="text-muted-foreground">
            Suivi individuel des étudiants et gestion des communications automatiques
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <MessageSquare className="h-4 w-4 mr-2" />
              Nouvelle relance
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Configurer une relance automatique</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="target">Cibler</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le public cible" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="overdue">Paiements en retard</SelectItem>
                    <SelectItem value="partial">Paiements partiels</SelectItem>
                    <SelectItem value="upcoming">Échéances à venir (7 jours)</SelectItem>
                    <SelectItem value="custom">Sélection personnalisée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="channel">Canal de communication</Label>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="sms" />
                    <Label htmlFor="sms">SMS</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="email" />
                    <Label htmlFor="email">Email</Label>
                  </div>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message personnalisé</Label>
                <Textarea 
                  id="message" 
                  placeholder="Bonjour {nom}, nous vous rappelons que votre paiement de {montant} est dû le {date}..."
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">Envoyer maintenant</Button>
                <Button variant="outline" className="flex-1">Programmer</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paiements à jour</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">847</div>
            <p className="text-xs text-muted-foreground">85% des étudiants</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paiements partiels</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">89</div>
            <p className="text-xs text-muted-foreground">9% des étudiants</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paiements en retard</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">64</div>
            <p className="text-xs text-muted-foreground">6% des étudiants</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Relances envoyées</CardTitle>
            <MessageSquare className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">156</div>
            <p className="text-xs text-muted-foreground">Cette semaine</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tracking" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tracking">Suivi individuel</TabsTrigger>
          <TabsTrigger value="installments">Gestion des acomptes</TabsTrigger>
          <TabsTrigger value="reminders">Relances automatiques</TabsTrigger>
          <TabsTrigger value="communications">Historique communications</TabsTrigger>
        </TabsList>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Suivi individuel des étudiants</CardTitle>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un étudiant (nom, code, email)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Statut de paiement" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="completed">À jour</SelectItem>
                    <SelectItem value="partial">Partiel</SelectItem>
                    <SelectItem value="overdue">En retard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((student) => (
                  <div key={student} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Jean Dupont</div>
                        <div className="text-sm text-muted-foreground">
                          #STU001 | Licence 2 - Informatique | jean.dupont@email.com
                        </div>
                      </div>
                    </div>
                    <div className="text-right mr-4">
                      <div className="font-bold">1,500,000 / 2,000,000 FCFA</div>
                      <div className="text-sm text-muted-foreground">Reste: 500,000 FCFA</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-100 text-yellow-800">Partiel</Badge>
                      <Button variant="outline" size="sm">
                        Voir détails
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="installments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des acomptes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3].map((installment) => (
                  <div key={installment} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">Plan d'acompte - Marie Martin</div>
                      <div className="text-sm text-muted-foreground">
                        3 versements de 350,000 FCFA | Prochain: 01/02/2025
                      </div>
                    </div>
                    <div className="text-right mr-4">
                      <div className="font-bold">700,000 / 1,050,000 FCFA</div>
                      <div className="text-sm text-green-600">2/3 versements effectués</div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">En cours</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reminders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Relances automatiques configurées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { type: 'Rappel échéance', target: 'Échéances dans 7 jours', channel: 'SMS + Email', status: 'Actif' },
                  { type: 'Relance retard', target: 'Paiements en retard', channel: 'SMS', status: 'Actif' },
                  { type: 'Confirmation paiement', target: 'Nouveau paiement', channel: 'Email', status: 'Actif' }
                ].map((reminder, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{reminder.type}</div>
                      <div className="text-sm text-muted-foreground">
                        Cible: {reminder.target} | Canal: {reminder.channel}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">{reminder.status}</Badge>
                      <Button variant="outline" size="sm">Modifier</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historique des communications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((comm) => (
                  <div key={comm} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                        {comm % 2 === 0 ? <Mail className="h-4 w-4 text-blue-600" /> : <Phone className="h-4 w-4 text-green-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Relance paiement - Jean Dupont</div>
                        <div className="text-sm text-muted-foreground">
                          {comm % 2 === 0 ? 'Email envoyé' : 'SMS envoyé'} | 17/01/2025 09:30
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Livré</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TrackingPage;