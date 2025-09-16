import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/ui/data-table';
import { Plus, FileText, Download, Eye, Calendar, CreditCard, Banknote, Receipt } from 'lucide-react';
import { Transaction } from '@/types';

const TreasuryManagementPage = () => {
  const [isNewTransactionOpen, setIsNewTransactionOpen] = useState(false);
  const [transactions] = useState<Transaction[]>([
    {
      id: "1",
      type: "encaissement",
      subtype: "Frais académiques",
      date: "2024-01-15",
      amount: 1200,
      currency: "TND",
      accountCode: "701001",
      studentId: "1",
      studentName: "Ahmed Ben Ali",
      reference: "RC001",
      description: "Paiement frais L1 Informatique",
      paymentMethod: "virement",
      status: "valide",
      receiptNumber: "R2024001",
      createdBy: "Caissier A",
      validatedAt: "2024-01-15T10:30:00Z"
    },
    {
      id: "2",
      type: "decaissement",
      subtype: "Fournitures bureau",
      date: "2024-01-14",
      amount: 250,
      currency: "TND",
      accountCode: "606001",
      reference: "FC002",
      description: "Achat matériel bureau",
      paymentMethod: "cheque",
      status: "valide",
      createdBy: "Comptable B",
      validatedAt: "2024-01-14T14:20:00Z"
    }
  ]);

  const transactionColumns = [
    {
      header: "Date",
      accessorKey: "date" as any,
      cell: (item: Transaction) => new Date(item.date).toLocaleDateString('fr-FR')
    },
    {
      header: "Type",
      accessorKey: "type" as any,
      cell: (item: Transaction) => (
        <Badge variant={item.type === 'encaissement' ? 'default' : 'secondary'}>
          {item.type === 'encaissement' ? 'Encaissement' : 'Décaissement'}
        </Badge>
      )
    },
    {
      header: "Sous-type",
      accessorKey: "subtype" as any
    },
    {
      header: "Montant",
      accessorKey: "amount" as any,
      cell: (item: Transaction) => `${item.amount} ${item.currency}`
    },
    {
      header: "Référence",
      accessorKey: "reference" as any
    },
    {
      header: "Statut",
      accessorKey: "status" as any,
      cell: (item: Transaction) => (
        <Badge variant={
          item.status === 'valide' ? 'default' : 
          item.status === 'brouillon' ? 'secondary' : 'destructive'
        }>
          {item.status}
        </Badge>
      )
    },
    {
      header: "Actions",
      accessorKey: "actions" as any,
      cell: (item: Transaction) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Eye className="h-4 w-4" />
          </Button>
          {item.receiptNumber && (
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4" />
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestion de Caisse</h1>
          <p className="text-muted-foreground">
            Enregistrement des encaissements et décaissements
          </p>
        </div>
        <Dialog open={isNewTransactionOpen} onOpenChange={setIsNewTransactionOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau Mouvement
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Enregistrer un mouvement</DialogTitle>
              <DialogDescription>
                Créer un nouveau mouvement d'encaissement ou de décaissement
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type de mouvement</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="encaissement">Encaissement</SelectItem>
                    <SelectItem value="decaissement">Décaissement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtype">Sous-type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le sous-type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frais_academiques">Frais académiques</SelectItem>
                    <SelectItem value="frais_inscription">Frais d'inscription</SelectItem>
                    <SelectItem value="fournitures">Fournitures</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Montant</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Devise</Label>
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
                <Label htmlFor="payment_method">Méthode de paiement</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner la méthode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="especes">Espèces</SelectItem>
                    <SelectItem value="cheque">Chèque</SelectItem>
                    <SelectItem value="virement">Virement</SelectItem>
                    <SelectItem value="externe">Externe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="account_code">Code comptable</Label>
                <Input placeholder="Ex: 701001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reference">Référence</Label>
                <Input placeholder="N° de pièce justificative" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea placeholder="Libellé du mouvement" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setIsNewTransactionOpen(false)}>
                Annuler
              </Button>
              <Button>Enregistrer en brouillon</Button>
              <Button>Valider</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Encaissements du jour</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">2,450 TND</div>
            <p className="text-xs text-muted-foreground">+12 transactions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Décaissements du jour</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">580 TND</div>
            <p className="text-xs text-muted-foreground">+3 transactions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solde de caisse</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,870 TND</div>
            <p className="text-xs text-muted-foreground">Solde disponible</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reçus générés</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">Ce mois-ci</p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Mouvements récents</CardTitle>
          <CardDescription>
            Liste des derniers encaissements et décaissements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={transactions}
            columns={transactionColumns}
            searchable={true}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default TreasuryManagementPage;