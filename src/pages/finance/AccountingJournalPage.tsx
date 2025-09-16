import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DataTable } from '@/components/ui/data-table';
import { Download, FileText, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface JournalEntry {
  id: string;
  date: string;
  pieceNumber: string;
  libelle: string;
  compteDebit: string;
  compteCredit: string;
  montant: number;
  devise: string;
  referenceTiers?: string;
  utilisateurSaisie: string;
  validated: boolean;
}

const AccountingJournalPage = () => {
  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: "1",
      date: "2024-01-15",
      pieceNumber: "RC001",
      libelle: "Paiement frais académiques - Ahmed Ben Ali",
      compteDebit: "512001",
      compteCredit: "701001",
      montant: 1200,
      devise: "TND",
      referenceTiers: "ETU001",
      utilisateurSaisie: "Caissier A",
      validated: true
    },
    {
      id: "2", 
      date: "2024-01-14",
      pieceNumber: "FC002",
      libelle: "Achat fournitures bureau",
      compteDebit: "606001",
      compteCredit: "401001",
      montant: 250,
      devise: "TND",
      referenceTiers: "FOUR001",
      utilisateurSaisie: "Comptable B",
      validated: true
    }
  ]);

  const journalColumns = [
    {
      header: "Date",
      accessorKey: "date" as any,
      cell: (item: JournalEntry) => new Date(item.date).toLocaleDateString('fr-FR')
    },
    {
      header: "N° Pièce",
      accessorKey: "pieceNumber" as any
    },
    {
      header: "Libellé",
      accessorKey: "libelle" as any,
      cell: (item: JournalEntry) => (
        <div className="max-w-xs truncate" title={item.libelle}>
          {item.libelle}
        </div>
      )
    },
    {
      header: "Compte Débit",
      accessorKey: "compteDebit" as any
    },
    {
      header: "Compte Crédit", 
      accessorKey: "compteCredit" as any
    },
    {
      header: "Montant",
      accessorKey: "montant" as any,
      cell: (item: JournalEntry) => `${item.montant} ${item.devise}`
    },
    {
      header: "Référence Tiers",
      accessorKey: "referenceTiers" as any
    },
    {
      header: "Utilisateur",
      accessorKey: "utilisateurSaisie" as any
    },
    {
      header: "Statut",
      accessorKey: "validated" as any,
      cell: (item: JournalEntry) => (
        <Badge variant={item.validated ? 'default' : 'secondary'}>
          {item.validated ? 'Validé' : 'En attente'}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Journal Comptable</h1>
          <p className="text-muted-foreground">
            Export des écritures comptables conformes aux normes
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Export XML
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date_debut">Date début</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date_fin">Date fin</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="compte">Compte comptable</Label>
              <Input placeholder="Ex: 701001" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type_mouvement">Type mouvement</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tous" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="encaissement">Encaissements</SelectItem>
                  <SelectItem value="decaissement">Décaissements</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="filiere">Filière</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Toutes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="informatique">Informatique</SelectItem>
                  <SelectItem value="genie_civil">Génie Civil</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="devise">Devise</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Toutes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="TND">TND</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 flex items-end">
              <Button className="w-full">
                Appliquer les filtres
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Débits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,450 TND</div>
            <p className="text-xs text-muted-foreground">2 écritures</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Crédits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,450 TND</div>
            <p className="text-xs text-muted-foreground">2 écritures</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Équilibrage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">0 TND</div>
            <p className="text-xs text-muted-foreground">Journal équilibré</p>
          </CardContent>
        </Card>
      </div>

      {/* Journal Entries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Écritures comptables</CardTitle>
          <CardDescription>
            Liste chronologique des écritures avec informations comptables
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={journalEntries}
            columns={journalColumns}
            searchable={true}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountingJournalPage;