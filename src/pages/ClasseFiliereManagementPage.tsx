
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import FiliereForm from "@/components/filieres/FiliereForm";
import ClassesList from "@/components/filieres/ClassesList";
import StudentsDialog from "@/components/filieres/StudentsDialog";
import EditClasseDialog from "@/components/filieres/EditClasseDialog";
import type { Filiere, Classe, Etudiant } from '@/types';

// Données mockées pour les filières
const mockFilieres: Filiere[] = [
  {
    id: '1',
    nom: 'Mathématiques et Informatique',
    cycle: 'Licence',
    classes: [
      {
        id: 'c1',
        nom: 'L1 Math-Info A',
        niveau: 1,
        filiereId: '1',
        etudiants: [
          { id: 'e1', nom: 'Dupont', prenom: 'Jean', matricule: 'MAT001', photo: '/placeholder.svg' },
          { id: 'e2', nom: 'Martin', prenom: 'Marie', matricule: 'MAT002', photo: '/placeholder.svg' },
          { id: 'e3', nom: 'Bernard', prenom: 'Paul', matricule: 'MAT003' },
        ]
      },
      {
        id: 'c2',
        nom: 'L2 Math-Info A',
        niveau: 2,
        filiereId: '1',
        etudiants: [
          { id: 'e4', nom: 'Durand', prenom: 'Sophie', matricule: 'MAT004', photo: '/placeholder.svg' },
          { id: 'e5', nom: 'Petit', prenom: 'Pierre', matricule: 'MAT005' },
        ]
      }
    ]
  },
  {
    id: '2',
    nom: 'Génie Civil',
    cycle: 'Ingénierie',
    classes: [
      {
        id: 'c3',
        nom: 'ING1 GC A',
        niveau: 1,
        filiereId: '2',
        etudiants: [
          { id: 'e6', nom: 'Moreau', prenom: 'Alice', matricule: 'GC001', photo: '/placeholder.svg' },
        ]
      }
    ]
  }
];

export default function ClasseFiliereManagementPage() {
  const { toast } = useToast();
  const [filieres, setFilieres] = useState<Filiere[]>(mockFilieres);
  const [selectedFiliere, setSelectedFiliere] = useState<Filiere | null>(null);
  const [editingFiliere, setEditingFiliere] = useState<Filiere | null>(null);
  const [studentsDialogOpen, setStudentsDialogOpen] = useState(false);
  const [selectedClasse, setSelectedClasse] = useState<Classe | null>(null);
  const [editClasseDialogOpen, setEditClasseDialogOpen] = useState(false);

  const handleCreateFiliere = (data: { nom: string; cycle: 'Licence' | 'Master' | 'Prépas' | 'Ingénierie' | 'Doctorat' }) => {
    if (editingFiliere) {
      setFilieres(filieres.map(f => 
        f.id === editingFiliere.id 
          ? { ...f, nom: data.nom, cycle: data.cycle }
          : f
      ));
      toast({
        title: "Filière modifiée",
        description: "La filière a été mise à jour avec succès.",
      });
      setEditingFiliere(null);
      if (selectedFiliere?.id === editingFiliere.id) {
        setSelectedFiliere({ ...selectedFiliere, nom: data.nom, cycle: data.cycle });
      }
    } else {
      const newFiliere: Filiere = {
        id: Math.random().toString(36).substr(2, 9),
        nom: data.nom,
        cycle: data.cycle,
        classes: []
      };
      setFilieres([...filieres, newFiliere]);
      toast({
        title: "Filière créée",
        description: "La nouvelle filière a été créée avec succès.",
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingFiliere(null);
  };

  const handleDeleteFiliere = (filiereId: string) => {
    setFilieres(filieres.filter(f => f.id !== filiereId));
    if (selectedFiliere?.id === filiereId) {
      setSelectedFiliere(null);
    }
    toast({
      title: "Filière supprimée",
      description: "La filière a été supprimée avec succès.",
    });
  };

  const handleEditClasse = (classe: Classe) => {
    setSelectedClasse(classe);
    setEditClasseDialogOpen(true);
  };

  const handleViewStudents = (classe: Classe) => {
    setSelectedClasse(classe);
    setStudentsDialogOpen(true);
  };

  const handleSaveClasse = (classeId: string, newNom: string) => {
    setFilieres(filieres.map(filiere => ({
      ...filiere,
      classes: filiere.classes.map(classe => 
        classe.id === classeId ? { ...classe, nom: newNom } : classe
      )
    })));

    if (selectedFiliere) {
      setSelectedFiliere({
        ...selectedFiliere,
        classes: selectedFiliere.classes.map(classe => 
          classe.id === classeId ? { ...classe, nom: newNom } : classe
        )
      });
    }

    toast({
      title: "Classe modifiée",
      description: "Le nom de la classe a été mis à jour avec succès.",
    });
  };

  const filiereColumns = [
    {
      header: "Nom de la filière",
      accessorKey: "nom" as keyof Filiere,
    },
    {
      header: "Cycle",
      accessorKey: "cycle" as keyof Filiere,
    },
    {
      header: "Nombre de classes",
      accessorKey: "classes" as keyof Filiere,
      cell: (filiere: Filiere) => filiere.classes?.length || 0,
    },
    {
      header: "Actions",
      accessorKey: "id" as keyof Filiere,
      cell: (filiere: Filiere) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditingFiliere(filiere)}
          >
            Modifier
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setSelectedFiliere(filiere)}
          >
            Voir classes
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteFiliere(filiere.id)}
          >
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Gestion des Filières et Classes</h1>
      
      <FiliereForm 
        onSubmit={handleCreateFiliere}
        editingFiliere={editingFiliere}
        onCancel={handleCancelEdit}
      />

      <Card>
        <CardHeader>
          <CardTitle>Liste des Filières</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filieres}
            columns={filiereColumns}
            searchable
            className="w-full"
          />
        </CardContent>
      </Card>

      <ClassesList 
        filiere={selectedFiliere}
        onEditClasse={handleEditClasse}
        onViewStudents={handleViewStudents}
      />

      <StudentsDialog
        classe={selectedClasse}
        open={studentsDialogOpen}
        onClose={() => setStudentsDialogOpen(false)}
      />

      <EditClasseDialog
        classe={selectedClasse}
        open={editClasseDialogOpen}
        onClose={() => setEditClasseDialogOpen(false)}
        onSave={handleSaveClasse}
      />
    </div>
  );
}
