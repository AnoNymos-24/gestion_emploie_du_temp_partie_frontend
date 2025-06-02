
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  UserPlus, 
  Edit, 
  Trash, 
  Ban, 
  Check, 
  FileText, 
  Filter
} from 'lucide-react';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { toast } from 'sonner';
import { Role, User, UserFilterOptions } from '@/types';
import { generateMockUsers } from '@/data/mockData';

const UsersManagementPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>(generateMockUsers(30));
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isBlockDialogOpen, setIsBlockDialogOpen] = useState(false);
  const [filters, setFilters] = useState<UserFilterOptions>({
    role: 'all',
    searchQuery: '',
  });

  // Filter users based on search query and role
  const filteredUsers = users.filter((user) => {
    // Filter by role
    if (filters.role !== 'all' && user.role !== filters.role) {
      return false;
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      return (
        user.firstName?.toLowerCase().includes(query) ||
        user.lastName?.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone?.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const handleViewUser = (user: User) => {
    // Navigate to user details page
    navigate(`/users/${user.id}`);
  };

  const handleEditUser = (user: User) => {
    // Navigate to edit user page
    navigate(`/users/edit/${user.id}`);
  };

  const handleAddUser = () => {
    // Navigate to add user page
    navigate('/users/add');
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setIsDeleteDialogOpen(true);
  };

  const handleToggleBlockUser = (user: User) => {
    setSelectedUser(user);
    setIsBlockDialogOpen(true);
  };

  const confirmDeleteUser = () => {
    if (selectedUser) {
      // Filter out the selected user from the users array
      setUsers(users.filter((user) => user.id !== selectedUser.id));
      toast.success(`L'utilisateur ${selectedUser.firstName} ${selectedUser.lastName} a été supprimé`);
      setIsDeleteDialogOpen(false);
    }
  };

  const confirmToggleBlockUser = () => {
    if (selectedUser) {
      // Toggle the isBlocked status for the selected user
      setUsers(users.map((user) => 
        user.id === selectedUser.id 
          ? { ...user, isBlocked: !user.isBlocked } 
          : user
      ));
      
      const action = selectedUser.isBlocked ? 'débloqué' : 'bloqué';
      toast.success(`L'utilisateur ${selectedUser.firstName} ${selectedUser.lastName} a été ${action}`);
      setIsBlockDialogOpen(false);
    }
  };

  const columns = [
    {
      header: 'Utilisateur',
      accessorKey: 'name' as keyof User,
      cell: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary font-medium">
                {user.firstName?.charAt(0) || ''}{user.lastName?.charAt(0) || ''}
              </div>
            )}
          </div>
          <div>
            <div className="font-medium">{user.firstName} {user.lastName}</div>
            <div className="text-sm text-muted-foreground">{user.email}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Rôle',
      accessorKey: 'role' as keyof User,
      cell: (user: User) => {
        let color = '';
        let label = '';
        
        switch (user.role) {
          case 'admin':
            color = 'bg-red-100 text-red-800';
            label = 'Administrateur';
            break;
          case 'teacher':
            color = 'bg-blue-100 text-blue-800';
            label = 'Enseignant';
            break;
          case 'student':
            color = 'bg-green-100 text-green-800';
            label = 'Étudiant';
            break;
          case 'parent':
            color = 'bg-purple-100 text-purple-800';
            label = 'Parent';
            break;
          default:
            color = 'bg-gray-100 text-gray-800';
            label = user.role;
        }
        
        return <Badge className={color}>{label}</Badge>;
      }
    },
    {
      header: 'Téléphone',
      accessorKey: 'phone' as keyof User,
    },
    {
      header: 'Statut',
      accessorKey: 'isBlocked' as keyof User,
      cell: (user: User) => (
        user.isBlocked 
          ? <Badge variant="destructive">Bloqué</Badge>
          : <Badge variant="outline" className="bg-green-100 text-green-800">Actif</Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof User,
      cell: (user: User) => (
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation();
              handleViewUser(user);
            }}
            title="Voir le détail"
          >
            <FileText className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation();
              handleEditUser(user);
            }}
            title="Modifier"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="text-red-500 hover:text-red-700"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteUser(user);
            }}
            title="Supprimer"
          >
            <Trash className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className={user.isBlocked ? "text-green-500 hover:text-green-700" : "text-amber-500 hover:text-amber-700"}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleBlockUser(user);
            }}
            title={user.isBlocked ? "Débloquer" : "Bloquer"}
          >
            {user.isBlocked ? <Check className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gestion des Utilisateurs</h1>
        <Button onClick={handleAddUser}>
          <UserPlus className="mr-2 h-4 w-4" />
          Ajouter un utilisateur
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Liste des utilisateurs</CardTitle>
          <CardDescription>
            Gérez les étudiants, parents et enseignants de l'établissement
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select 
                value={filters.role} 
                onValueChange={(value) => setFilters({ ...filters, role: value as Role | 'all' })}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrer par rôle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les rôles</SelectItem>
                  <SelectItem value="student">Étudiants</SelectItem>
                  <SelectItem value="parent">Parents</SelectItem>
                  <SelectItem value="teacher">Enseignants</SelectItem>
                  <SelectItem value="admin">Administrateurs</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="relative w-full md:w-auto flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Rechercher par nom, email ou téléphone..." 
                className="pl-8" 
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              />
            </div>
          </div>
          
          <DataTable 
            columns={columns} 
            data={filteredUsers} 
            onRowClick={handleViewUser}
          />
        </CardContent>
      </Card>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer cet utilisateur</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer définitivement cet utilisateur ? Cette action ne peut pas être annulée.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Annuler</Button>
            <Button variant="destructive" onClick={confirmDeleteUser}>Supprimer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Block/Unblock Confirmation Dialog */}
      <Dialog open={isBlockDialogOpen} onOpenChange={setIsBlockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedUser?.isBlocked ? 'Débloquer' : 'Bloquer'} cet utilisateur
            </DialogTitle>
            <DialogDescription>
              {selectedUser?.isBlocked 
                ? "Êtes-vous sûr de vouloir débloquer cet utilisateur ? Il pourra à nouveau accéder à la plateforme."
                : "Êtes-vous sûr de vouloir bloquer cet utilisateur ? Il ne pourra plus accéder à la plateforme, mais ses données seront conservées."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBlockDialogOpen(false)}>Annuler</Button>
            <Button 
              variant={selectedUser?.isBlocked ? "default" : "destructive"} 
              onClick={confirmToggleBlockUser}
            >
              {selectedUser?.isBlocked ? 'Débloquer' : 'Bloquer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UsersManagementPage;
