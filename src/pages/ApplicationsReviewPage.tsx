
import React, { useState } from 'react';
import { toast } from 'sonner';
import { 
  Download, 
  Mail, 
  CheckCircle, 
  XCircle, 
  Eye,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { ApplicationStatus, PreEnrollmentApplication } from '@/types';

// Mock data for demo purposes
const mockApplications: PreEnrollmentApplication[] = [
  {
    id: '1',
    firstName: 'Jean',
    lastName: 'Dupont',
    dateOfBirth: '1998-05-15',
    placeOfBirth: 'Paris',
    nationality: 'Française',
    email: 'jean.dupont@example.com',
    phone: '+33612345678',
    address: '123 Rue de Paris, 75001 Paris',
    desiredLevel: 'Licence',
    desiredProgram: 'Informatique',
    documents: {
      diploma: '/documents/jean_dupont_diploma.pdf',
      transcripts: ['/documents/jean_dupont_transcript1.pdf', '/documents/jean_dupont_transcript2.pdf'],
      identityDocument: '/documents/jean_dupont_id.pdf',
      applicationForm: '/documents/jean_dupont_application.pdf',
    },
    paymentMethod: 'credit_card',
    paymentStatus: 'completed',
    applicationStatus: 'pending',
    submittedAt: '2023-05-20T14:30:00Z',
    completedStep: 3
  },
  {
    id: '2',
    firstName: 'Marie',
    lastName: 'Laurent',
    dateOfBirth: '1997-09-22',
    placeOfBirth: 'Lyon',
    nationality: 'Française',
    email: 'marie.laurent@example.com',
    phone: '+33698765432',
    address: '456 Avenue de Lyon, 69001 Lyon',
    desiredLevel: 'Master',
    desiredProgram: 'Marketing Digital',
    documents: {
      diploma: '/documents/marie_laurent_diploma.pdf',
      transcripts: ['/documents/marie_laurent_transcript.pdf'],
      identityDocument: '/documents/marie_laurent_id.pdf',
      applicationForm: '/documents/marie_laurent_application.pdf',
      paymentProof: '/documents/marie_laurent_payment.pdf',
    },
    paymentMethod: 'bank_transfer',
    paymentStatus: 'completed',
    applicationStatus: 'pending',
    submittedAt: '2023-05-18T10:15:00Z',
    completedStep: 3
  },
];

const ApplicationsReviewPage: React.FC = () => {
  const [applications, setApplications] = useState<PreEnrollmentApplication[]>(mockApplications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  const [selectedApplication, setSelectedApplication] = useState<PreEnrollmentApplication | null>(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [confirmActionOpen, setConfirmActionOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);

  // Filter applications based on search term and status
  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      `${app.firstName} ${app.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
      app.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || app.applicationStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (application: PreEnrollmentApplication) => {
    setSelectedApplication(application);
    setViewDetailsOpen(true);
  };

  const handleActionConfirm = (application: PreEnrollmentApplication, action: 'approve' | 'reject') => {
    setSelectedApplication(application);
    setActionType(action);
    setConfirmActionOpen(true);
  };

  const executeAction = () => {
    if (!selectedApplication || !actionType) return;
    
    // Update application status
    const updatedApplications = applications.map(app => {
      if (app.id === selectedApplication.id) {
        return {
          ...app,
          applicationStatus: actionType === 'approve' ? 'approved' : 'rejected',
          reviewedAt: new Date().toISOString()
        };
      }
      return app;
    });
    
    setApplications(updatedApplications as PreEnrollmentApplication[]);
    setConfirmActionOpen(false);
    
    // Send email notification (in a real app this would call an API)
    const actionText = actionType === 'approve' ? 'acceptée' : 'rejetée';
    toast.success(`La candidature de ${selectedApplication.firstName} ${selectedApplication.lastName} a été ${actionText}. Un email de notification a été envoyé.`);
  };

  const handleDownloadDocument = (url: string, filename: string) => {
    // In a real app, this would trigger an actual download
    // For this demo, just show a toast
    toast.success(`Téléchargement de ${filename} démarré`);
  };

  // Function to render status badge with appropriate color
  const StatusBadge = ({ status }: { status: ApplicationStatus }) => {
    switch(status) {
      case 'approved':
        return <Badge className="bg-green-500">Acceptée</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500">Rejetée</Badge>;
      default:
        return <Badge className="bg-yellow-500">En attente</Badge>;
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Revue des Candidatures</h1>
          <p className="text-muted-foreground mt-2">
            Examinez et gérez les demandes de pré-inscription soumises.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <Button variant="outline" className="w-full sm:w-auto" asChild>
            <a href="/pre-enrollment" target="_blank" rel="noopener noreferrer">
              Voir le formulaire de pré-inscription
            </a>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des candidatures</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou email..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as ApplicationStatus | 'all')}
            >
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="approved">Acceptée</SelectItem>
                <SelectItem value="rejected">Rejetée</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidat</TableHead>
                  <TableHead>Programme</TableHead>
                  <TableHead>Date de soumission</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-6">
                      Aucune candidature trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div className="font-medium">{application.firstName} {application.lastName}</div>
                        <div className="text-sm text-muted-foreground">{application.email}</div>
                      </TableCell>
                      <TableCell>
                        <div>{application.desiredProgram}</div>
                        <div className="text-sm text-muted-foreground">{application.desiredLevel}</div>
                      </TableCell>
                      <TableCell>
                        {new Date(application.submittedAt).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric'
                        })}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={application.applicationStatus} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleViewDetails(application)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Détails
                          </Button>
                          {application.applicationStatus === 'pending' && (
                            <>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800"
                                onClick={() => handleActionConfirm(application, 'approve')}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Accepter
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800"
                                onClick={() => handleActionConfirm(application, 'reject')}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Rejeter
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Details Dialog */}
      {selectedApplication && (
        <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-auto">
            <DialogHeader>
              <DialogTitle>Détails de la candidature</DialogTitle>
              <DialogDescription>
                Candidature soumise le {new Date(selectedApplication.submittedAt).toLocaleDateString('fr-FR')}
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Informations personnelles</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">Nom complet</div>
                  <div className="text-sm">{selectedApplication.firstName} {selectedApplication.lastName}</div>
                  
                  <div className="text-sm font-medium">Date de naissance</div>
                  <div className="text-sm">{new Date(selectedApplication.dateOfBirth).toLocaleDateString('fr-FR')}</div>
                  
                  <div className="text-sm font-medium">Lieu de naissance</div>
                  <div className="text-sm">{selectedApplication.placeOfBirth}</div>
                  
                  <div className="text-sm font-medium">Nationalité</div>
                  <div className="text-sm">{selectedApplication.nationality}</div>
                  
                  <div className="text-sm font-medium">Email</div>
                  <div className="text-sm">{selectedApplication.email}</div>
                  
                  <div className="text-sm font-medium">Téléphone</div>
                  <div className="text-sm">{selectedApplication.phone}</div>
                  
                  <div className="text-sm font-medium">Adresse</div>
                  <div className="text-sm">{selectedApplication.address}</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Programme souhaité</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">Niveau</div>
                  <div className="text-sm">{selectedApplication.desiredLevel}</div>
                  
                  <div className="text-sm font-medium">Programme</div>
                  <div className="text-sm">{selectedApplication.desiredProgram}</div>
                  
                  <div className="text-sm font-medium">Statut de paiement</div>
                  <div className="text-sm">
                    <Badge className={selectedApplication.paymentStatus === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}>
                      {selectedApplication.paymentStatus === 'completed' ? 'Complété' : 'En attente'}
                    </Badge>
                  </div>
                  
                  <div className="text-sm font-medium">Méthode de paiement</div>
                  <div className="text-sm">
                    {selectedApplication.paymentMethod === 'credit_card' && 'Carte de crédit'}
                    {selectedApplication.paymentMethod === 'paypal' && 'PayPal'}
                    {selectedApplication.paymentMethod === 'bank_transfer' && 'Virement bancaire'}
                  </div>
                  
                  <div className="text-sm font-medium">Statut de candidature</div>
                  <div className="text-sm">
                    <StatusBadge status={selectedApplication.applicationStatus} />
                  </div>
                </div>
              </div>
              
              <div className="col-span-1 md:col-span-2 space-y-4">
                <h3 className="text-lg font-medium">Documents</h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-md border flex justify-between items-center">
                      <span>Diplôme</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadDocument(selectedApplication.documents.diploma, 'diplome.pdf')}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Télécharger
                      </Button>
                    </div>
                    
                    <div className="p-3 rounded-md border flex justify-between items-center">
                      <span>Pièce d'identité</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadDocument(selectedApplication.documents.identityDocument, 'identite.pdf')}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Télécharger
                      </Button>
                    </div>
                    
                    <div className="p-3 rounded-md border flex justify-between items-center">
                      <span>Formulaire de candidature</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadDocument(selectedApplication.documents.applicationForm, 'formulaire.pdf')}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Télécharger
                      </Button>
                    </div>
                    
                    {selectedApplication.documents.paymentProof && (
                      <div className="p-3 rounded-md border flex justify-between items-center">
                        <span>Preuve de paiement</span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDownloadDocument(selectedApplication.documents.paymentProof!, 'paiement.pdf')}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Télécharger
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium mb-2">Relevés de notes ({selectedApplication.documents.transcripts.length})</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedApplication.documents.transcripts.map((transcript, index) => (
                        <div key={index} className="p-3 rounded-md border flex justify-between items-center">
                          <span>Relevé de notes {index + 1}</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadDocument(transcript, `releve_${index + 1}.pdf`)}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Télécharger
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              {selectedApplication.applicationStatus === 'pending' && (
                <>
                  <Button
                    variant="outline"
                    className="bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800"
                    onClick={() => {
                      setViewDetailsOpen(false);
                      handleActionConfirm(selectedApplication, 'reject');
                    }}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Rejeter
                  </Button>
                  <Button
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      setViewDetailsOpen(false);
                      handleActionConfirm(selectedApplication, 'approve');
                    }}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Accepter
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  toast.success(`Un email a été envoyé à ${selectedApplication.email}`);
                }}
              >
                <Mail className="h-4 w-4 mr-1" />
                Contacter
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Confirm Action Dialog */}
      <Dialog open={confirmActionOpen} onOpenChange={setConfirmActionOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Accepter cette candidature ?' : 'Rejeter cette candidature ?'}
            </DialogTitle>
            <DialogDescription>
              {actionType === 'approve' 
                ? "Un email d'acceptation sera automatiquement envoyé au candidat."
                : "Un email de rejet sera automatiquement envoyé au candidat."}
            </DialogDescription>
          </DialogHeader>
          
          {selectedApplication && (
            <div className="py-4">
              <p className="mb-2"><strong>Candidat:</strong> {selectedApplication.firstName} {selectedApplication.lastName}</p>
              <p className="mb-2"><strong>Email:</strong> {selectedApplication.email}</p>
              <p><strong>Programme:</strong> {selectedApplication.desiredProgram} ({selectedApplication.desiredLevel})</p>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmActionOpen(false)}>
              Annuler
            </Button>
            <Button
              variant={actionType === 'approve' ? 'default' : 'destructive'}
              onClick={executeAction}
            >
              {actionType === 'approve' ? 'Accepter' : 'Rejeter'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApplicationsReviewPage;
