import React, { useState } from 'react';
import { ArrowLeft, Eye, Edit, Ban, Trash2, Shield, ShieldOff, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { toast } from '@/hooks/use-toast';
import { AdminAccount, ActivityLog } from '@/types/settings';

const AccountListPage = () => {
  const [selectedAccount, setSelectedAccount] = useState<AdminAccount | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  // Mock data
  const [adminAccounts, setAdminAccounts] = useState<AdminAccount[]>([
    {
      id: '1',
      firstName: 'Marie',
      lastName: 'Diop',
      email: 'marie.diop@timeuniversity.com',
      role: 'Webmaster',
      phone: '+221 77 123 45 67',
      address: 'Dakar, Sénégal',
      nationality: 'Sénégalaise',
      carteIdentite: 'carte-marie.pdf',
      authorization: ['dashboard', 'articles', 'events', 'website-content'],
      createdAt: '2024-01-15T10:30:00Z',
      isBlocked: false
    },
    {
      id: '2',
      firstName: 'Amadou',
      lastName: 'Ba',
      email: 'amadou.ba@timeuniversity.com',
      role: 'Responsable Pédagogie',
      phone: '+221 77 987 65 43',
      address: 'Thiès, Sénégal',
      nationality: 'Sénégalaise',
      carteIdentite: 'carte-amadou.pdf',
      authorization: ['dashboard', 'academic-programs', 'timetables', 'grades'],
      createdAt: '2024-02-20T14:15:00Z',
      isBlocked: false,
      descriptionTache: 'Gestion des programmes académiques et des emplois du temps'
    },
    {
      id: '3',
      firstName: 'Fatou',
      lastName: 'Sall',
      email: 'fatou.sall@timeuniversity.com',
      role: 'Responsable Communication',
      phone: '+221 78 456 78 90',
      address: 'Saint-Louis, Sénégal',
      nationality: 'Sénégalaise',
      carteIdentite: 'carte-fatou.pdf',
      authorization: ['messages', 'articles', 'events'],
      createdAt: '2024-03-10T09:45:00Z',
      isBlocked: true
    }
  ]);

  const mockActivityLogs: ActivityLog[] = [
    {
      id: '1',
      adminId: '1',
      adminName: 'Marie Diop',
      action: 'Connexion',
      details: 'Connexion réussie',
      timestamp: '2024-07-26T10:30:00Z',
      ipAddress: '192.168.1.100'
    },
    {
      id: '2',
      adminId: '1',
      adminName: 'Marie Diop',
      action: 'Création article',
      details: 'Article "Nouvelle formation" créé',
      timestamp: '2024-07-26T11:15:00Z',
      ipAddress: '192.168.1.100'
    },
    {
      id: '3',
      adminId: '2',
      adminName: 'Amadou Ba',
      action: 'Modification emploi du temps',
      details: 'Emploi du temps Licence 2 modifié',
      timestamp: '2024-07-26T14:20:00Z',
      ipAddress: '192.168.1.150'
    }
  ];

  const handleBlockUnblock = (accountId: string) => {
    setAdminAccounts(accounts => 
      accounts.map(account => 
        account.id === accountId 
          ? { ...account, isBlocked: !account.isBlocked }
          : account
      )
    );
    
    const account = adminAccounts.find(a => a.id === accountId);
    toast({
      title: "Succès",
      description: `Compte ${account?.isBlocked ? 'débloqué' : 'bloqué'} avec succès`
    });
  };

  const handleDelete = (accountId: string) => {
    setAdminAccounts(accounts => accounts.filter(account => account.id !== accountId));
    toast({
      title: "Succès",
      description: "Compte supprimé avec succès"
    });
  };

  const viewActivityLog = (account: AdminAccount) => {
    // Filter logs for this admin
    const logs = mockActivityLogs.filter(log => log.adminId === account.id);
    setActivityLogs(logs);
    setSelectedAccount(account);
  };

  const getStatusBadge = (account: AdminAccount) => {
    if (account.isBlocked) {
      return <Badge variant="destructive">Bloqué</Badge>;
    }
    return <Badge variant="default">Actif</Badge>;
  };

  const getPermissionsText = (authorization: string[]) => {
    return `${authorization.length} page${authorization.length > 1 ? 's' : ''} autorisée${authorization.length > 1 ? 's' : ''}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/settings">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux paramètres
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Liste des comptes administrateurs</h1>
          <p className="text-gray-600 mt-2">
            Gérez tous les comptes administrateurs secondaires
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {adminAccounts.map((account) => (
          <Card key={account.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={account.avatar} alt={`${account.firstName} ${account.lastName}`} />
                    <AvatarFallback>
                      {account.firstName[0]}{account.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h3 className="font-semibold text-lg">
                      {account.firstName} {account.lastName}
                    </h3>
                    <p className="text-gray-600">{account.role}</p>
                    <p className="text-sm text-gray-500">{account.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {getStatusBadge(account)}
                      <span className="text-xs text-gray-500">
                        {getPermissionsText(account.authorization)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Profil de {account.firstName} {account.lastName}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-500">Email</label>
                            <p>{account.email}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">Téléphone</label>
                            <p>{account.phone}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">Nationalité</label>
                            <p>{account.nationality}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">Créé le</label>
                            <p>{new Date(account.createdAt).toLocaleDateString('fr-FR')}</p>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Adresse</label>
                          <p>{account.address}</p>
                        </div>
                        {account.descriptionTache && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Description des tâches</label>
                            <p>{account.descriptionTache}</p>
                          </div>
                        )}
                        <div>
                          <label className="text-sm font-medium text-gray-500">Pages autorisées</label>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {account.authorization.map((page) => (
                              <Badge key={page} variant="outline" className="text-xs">
                                {page}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>

                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => viewActivityLog(account)}
                  >
                    <Activity className="h-4 w-4" />
                  </Button>

                  <Button 
                    variant={account.isBlocked ? "default" : "outline"} 
                    size="sm"
                    onClick={() => handleBlockUnblock(account.id)}
                  >
                    {account.isBlocked ? <Shield className="h-4 w-4" /> : <ShieldOff className="h-4 w-4" />}
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer le compte</AlertDialogTitle>
                        <AlertDialogDescription>
                          Êtes-vous sûr de vouloir supprimer le compte de {account.firstName} {account.lastName} ?
                          Cette action est irréversible.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(account.id)}>
                          Supprimer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Log Dialog */}
      <Dialog open={!!selectedAccount} onOpenChange={() => setSelectedAccount(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              Journal d'activité - {selectedAccount?.firstName} {selectedAccount?.lastName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {activityLogs.length > 0 ? (
              activityLogs.map((log) => (
                <div key={log.id} className="border-l-2 border-blue-200 pl-4 py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{log.action}</h4>
                      <p className="text-sm text-gray-600">{log.details}</p>
                      {log.ipAddress && (
                        <p className="text-xs text-gray-500">IP: {log.ipAddress}</p>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleString('fr-FR')}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">
                Aucune activité enregistrée pour cet administrateur
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AccountListPage;