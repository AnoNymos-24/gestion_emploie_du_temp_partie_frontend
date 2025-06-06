
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/ui/data-table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { CreditCard, Edit, Receipt, Plus, Download, Eye, Settings } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentTranches {
  tranche1: number; // percentage
  tranche2: number; // percentage
  tranche3: number; // percentage
}

interface AcademicFees {
  'Économie et Gestion': number;
  'Sciences Et Technologie': number;
  'Mastères Professionnels': number;
  'Mastères de Recherche': number;
}

interface RegistrationFees {
  local: number;
  international: number;
  dossierReview: number;
}

interface StudentPayment {
  id: string;
  studentName: string;
  studentId: string;
  class: string;
  domain: string;
  isInternational: boolean;
  totalFees: number;
  paidAmount: number;
  tranchesPaid: number;
  lastPaymentDate: string;
  nextDueDate: string;
  status: 'on-time' | 'warning' | 'overdue';
  receipts: PaymentReceipt[];
}

interface PaymentReceipt {
  id: string;
  amount: number;
  date: string;
  tranche: number;
  receiptNumber: string;
}

const mockPaymentTranches: PaymentTranches = {
  tranche1: 40,
  tranche2: 35,
  tranche3: 25
};

const mockAcademicFees: AcademicFees = {
  'Économie et Gestion': 500000,
  'Sciences Et Technologie': 600000,
  'Mastères Professionnels': 750000,
  'Mastères de Recherche': 700000
};

const mockRegistrationFees: RegistrationFees = {
  local: 25000,
  international: 50000,
  dossierReview: 15000
};

const mockStudentPayments: StudentPayment[] = [
  {
    id: '1',
    studentName: 'Jean Dupont',
    studentId: 'ETU001',
    class: 'L3 Informatique',
    domain: 'Sciences Et Technologie',
    isInternational: false,
    totalFees: 600000,
    paidAmount: 440000,
    tranchesPaid: 2,
    lastPaymentDate: '2024-02-15',
    nextDueDate: '2024-04-15',
    status: 'on-time',
    receipts: [
      { id: 'R1', amount: 240000, date: '2024-01-15', tranche: 1, receiptNumber: 'REC-2024-001' },
      { id: 'R2', amount: 200000, date: '2024-02-15', tranche: 2, receiptNumber: 'REC-2024-002' }
    ]
  },
  {
    id: '2',
    studentName: 'Marie Martin',
    studentId: 'ETU002',
    class: 'M1 Gestion',
    domain: 'Économie et Gestion',
    isInternational: true,
    totalFees: 500000,
    paidAmount: 200000,
    tranchesPaid: 1,
    lastPaymentDate: '2024-01-10',
    nextDueDate: '2024-01-05',
    status: 'overdue',
    receipts: [
      { id: 'R3', amount: 200000, date: '2024-01-10', tranche: 1, receiptNumber: 'REC-2024-003' }
    ]
  }
];

const PaymentsPage: React.FC = () => {
  const [paymentTranches, setPaymentTranches] = useState<PaymentTranches>(mockPaymentTranches);
  const [academicFees, setAcademicFees] = useState<AcademicFees>(mockAcademicFees);
  const [registrationFees, setRegistrationFees] = useState<RegistrationFees>(mockRegistrationFees);
  const [studentPayments, setStudentPayments] = useState<StudentPayment[]>(mockStudentPayments);
  const [customAmount, setCustomAmount] = useState<number>(0);
  const [isEditingSettings, setIsEditingSettings] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentPayment | null>(null);
  const [isPaymentDialog, setIsPaymentDialog] = useState(false);
  const [isReceiptsDialog, setIsReceiptsDialog] = useState(false);

  // Calculs pour les aperçus
  const totalStudents = studentPayments.length;
  const studentsAboveTranche1 = studentPayments.filter(s => (s.paidAmount / s.totalFees) >= (paymentTranches.tranche1 / 100)).length;
  const studentsAboveTranche2 = studentPayments.filter(s => (s.paidAmount / s.totalFees) >= ((paymentTranches.tranche1 + paymentTranches.tranche2) / 100)).length;
  const studentsAboveTranche3 = studentPayments.filter(s => (s.paidAmount / s.totalFees) >= 1).length;
  
  const totalExpected = studentPayments.reduce((sum, s) => sum + s.totalFees, 0);
  const totalCollected = studentPayments.reduce((sum, s) => sum + s.paidAmount, 0);
  
  const studentsAboveCustom = customAmount > 0 ? studentPayments.filter(s => s.paidAmount >= customAmount).length : 0;
  const studentsBelowCustom = customAmount > 0 ? totalStudents - studentsAboveCustom : 0;

  const handlePayment = (formData: FormData) => {
    const paidAmount = parseFloat(formData.get('paidAmount') as string);
    
    if (selectedStudent) {
      const newTranche = selectedStudent.tranchesPaid + 1;
      const receiptNumber = `REC-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const newReceipt: PaymentReceipt = {
        id: Date.now().toString(),
        amount: paidAmount,
        date: new Date().toISOString().split('T')[0],
        tranche: newTranche,
        receiptNumber
      };

      const updatedStudent = {
        ...selectedStudent,
        paidAmount: selectedStudent.paidAmount + paidAmount,
        tranchesPaid: newTranche,
        lastPaymentDate: new Date().toISOString().split('T')[0],
        receipts: [...selectedStudent.receipts, newReceipt]
      };

      setStudentPayments(prev => prev.map(student => 
        student.id === selectedStudent.id ? updatedStudent : student
      ));

      generateReceipt(newReceipt, updatedStudent);
      toast.success('Paiement enregistré et reçu généré');
    }
    setIsPaymentDialog(false);
    setSelectedStudent(null);
  };

  const generateReceipt = (receipt: PaymentReceipt, student: StudentPayment) => {
    console.log(`Génération du reçu PDF ${receipt.receiptNumber} pour ${student.studentName}`);
  };

  const downloadReceipt = (receipt: PaymentReceipt) => {
    console.log(`Téléchargement du reçu ${receipt.receiptNumber}`);
    toast.success('Téléchargement du reçu en cours...');
  };

  const updateSettings = (formData: FormData) => {
    const newTranches: PaymentTranches = {
      tranche1: parseFloat(formData.get('tranche1') as string),
      tranche2: parseFloat(formData.get('tranche2') as string),
      tranche3: parseFloat(formData.get('tranche3') as string)
    };

    const newAcademicFees: AcademicFees = {
      'Économie et Gestion': parseFloat(formData.get('ecoGestion') as string),
      'Sciences Et Technologie': parseFloat(formData.get('sciencesTech') as string),
      'Mastères Professionnels': parseFloat(formData.get('masteresPro') as string),
      'Mastères de Recherche': parseFloat(formData.get('masteresRech') as string)
    };

    const newRegistrationFees: RegistrationFees = {
      local: parseFloat(formData.get('feeLocal') as string),
      international: parseFloat(formData.get('feeInternational') as string),
      dossierReview: parseFloat(formData.get('feeDossier') as string)
    };

    setPaymentTranches(newTranches);
    setAcademicFees(newAcademicFees);
    setRegistrationFees(newRegistrationFees);
    setIsEditingSettings(false);
    toast.success('Paramètres mis à jour');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'on-time': return 'À jour';
      case 'warning': return 'Attention';
      case 'overdue': return 'En retard';
      default: return 'Inconnu';
    }
  };

  const studentColumns = [
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof StudentPayment,
      cell: (student: StudentPayment) => (
        <div>
          <div className="font-medium">{student.studentName}</div>
          <div className="text-sm text-muted-foreground">{student.studentId}</div>
        </div>
      )
    },
    {
      header: 'Classe',
      accessorKey: 'class' as keyof StudentPayment,
    },
    {
      header: 'Tranches payées',
      accessorKey: 'tranchesPaid' as keyof StudentPayment,
      cell: (student: StudentPayment) => (
        <div className="text-center">
          <span className="font-bold text-lg">{student.tranchesPaid}</span>
          <div className="text-xs text-muted-foreground">/ 3</div>
        </div>
      )
    },
    {
      header: 'Montant',
      accessorKey: 'paidAmount' as keyof StudentPayment,
      cell: (student: StudentPayment) => (
        <div>
          <div>{student.paidAmount.toLocaleString()} / {student.totalFees.toLocaleString()} FCFA</div>
          <div className="text-sm text-red-600">
            Reste: {(student.totalFees - student.paidAmount).toLocaleString()} FCFA
          </div>
        </div>
      )
    },
    {
      header: 'Statut',
      accessorKey: 'status' as keyof StudentPayment,
      cell: (student: StudentPayment) => (
        <Badge className={getStatusColor(student.status)}>
          {getStatusLabel(student.status)}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof StudentPayment,
      cell: (student: StudentPayment) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedStudent(student);
              setIsPaymentDialog(true);
            }}
          >
            <CreditCard className="h-4 w-4 mr-1" />
            Paiement
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedStudent(student);
              setIsReceiptsDialog(true);
            }}
          >
            <Eye className="h-4 w-4 mr-1" />
            Reçus
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestion des Paiements</h1>
        <p className="text-muted-foreground">
          Gérez les frais de scolarité et les paiements des étudiants
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Aperçus</TabsTrigger>
          <TabsTrigger value="fees">Frais de scolarité</TabsTrigger>
          <TabsTrigger value="payments">Paiements des étudiants</TabsTrigger>
        </TabsList>

        {/* Section Aperçus */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Tranche 1 payée</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {((studentsAboveTranche1 / totalStudents) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  {studentsAboveTranche1} / {totalStudents} étudiants
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Tranche 2 payée</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {((studentsAboveTranche2 / totalStudents) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  {studentsAboveTranche2} / {totalStudents} étudiants
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Entièrement payé</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-600">
                  {((studentsAboveTranche3 / totalStudents) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  {studentsAboveTranche3} / {totalStudents} étudiants
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Taux d'encaissement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {((totalCollected / totalExpected) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  {totalCollected.toLocaleString()} / {totalExpected.toLocaleString()} FCFA
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Analyse personnalisée</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Label htmlFor="customAmount">Montant seuil (FCFA)</Label>
                <Input
                  id="customAmount"
                  type="number"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(parseFloat(e.target.value) || 0)}
                  placeholder="Entrez un montant"
                  className="w-[200px]"
                />
              </div>
              
              {customAmount > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {studentsAboveCustom}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Étudiants au-dessus de {customAmount.toLocaleString()} FCFA
                        </div>
                        <div className="text-lg font-medium">
                          {((studentsAboveCustom / totalStudents) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">
                          {studentsBelowCustom}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Étudiants en-dessous de {customAmount.toLocaleString()} FCFA
                        </div>
                        <div className="text-lg font-medium">
                          {((studentsBelowCustom / totalStudents) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Section Frais de scolarité */}
        <TabsContent value="fees" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Configuration des frais</CardTitle>
                <Button onClick={() => setIsEditingSettings(true)}>
                  <Settings className="h-4 w-4 mr-2" />
                  Modifier
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Répartition des tranches de paiement</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{paymentTranches.tranche1}%</div>
                    <div className="text-sm text-muted-foreground">Première tranche</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{paymentTranches.tranche2}%</div>
                    <div className="text-sm text-muted-foreground">Deuxième tranche</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{paymentTranches.tranche3}%</div>
                    <div className="text-sm text-muted-foreground">Troisième tranche</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-3">Frais académiques par domaine</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {Object.entries(academicFees).map(([domain, fee]) => (
                    <div key={domain} className="flex justify-between items-center p-3 border rounded-lg">
                      <span className="font-medium">{domain}</span>
                      <span className="text-lg font-bold">{fee.toLocaleString()} FCFA</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-3">Frais d'inscription</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-xl font-bold text-blue-600">{registrationFees.local.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Étudiants locaux</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-xl font-bold text-green-600">{registrationFees.international.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Étudiants internationaux</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-xl font-bold text-purple-600">{registrationFees.dossierReview.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Étude de dossier</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Section Paiements des étudiants */}
        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Paiements des étudiants</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={studentColumns} 
                data={studentPayments}
                searchable
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog de modification des paramètres */}
      <Dialog open={isEditingSettings} onOpenChange={setIsEditingSettings}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier les paramètres de frais</DialogTitle>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault();
            updateSettings(new FormData(e.currentTarget));
          }}>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Pourcentages des tranches</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="tranche1">Tranche 1 (%)</Label>
                    <Input
                      id="tranche1"
                      name="tranche1"
                      type="number"
                      defaultValue={paymentTranches.tranche1}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="tranche2">Tranche 2 (%)</Label>
                    <Input
                      id="tranche2"
                      name="tranche2"
                      type="number"
                      defaultValue={paymentTranches.tranche2}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="tranche3">Tranche 3 (%)</Label>
                    <Input
                      id="tranche3"
                      name="tranche3"
                      type="number"
                      defaultValue={paymentTranches.tranche3}
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-3">Frais académiques (FCFA)</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="ecoGestion">Économie et Gestion</Label>
                    <Input
                      id="ecoGestion"
                      name="ecoGestion"
                      type="number"
                      defaultValue={academicFees['Économie et Gestion']}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="sciencesTech">Sciences Et Technologie</Label>
                    <Input
                      id="sciencesTech"
                      name="sciencesTech"
                      type="number"
                      defaultValue={academicFees['Sciences Et Technologie']}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="masteresPro">Mastères Professionnels</Label>
                    <Input
                      id="masteresPro"
                      name="masteresPro"
                      type="number"
                      defaultValue={academicFees['Mastères Professionnels']}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="masteresRech">Mastères de Recherche</Label>
                    <Input
                      id="masteresRech"
                      name="masteresRech"
                      type="number"
                      defaultValue={academicFees['Mastères de Recherche']}
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-3">Frais d'inscription (FCFA)</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="feeLocal">Étudiants locaux</Label>
                    <Input
                      id="feeLocal"
                      name="feeLocal"
                      type="number"
                      defaultValue={registrationFees.local}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="feeInternational">Étudiants internationaux</Label>
                    <Input
                      id="feeInternational"
                      name="feeInternational"
                      type="number"
                      defaultValue={registrationFees.international}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="feeDossier">Étude de dossier</Label>
                    <Input
                      id="feeDossier"
                      name="feeDossier"
                      type="number"
                      defaultValue={registrationFees.dossierReview}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button type="submit">Sauvegarder</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog d'enregistrement de paiement */}
      <Dialog open={isPaymentDialog} onOpenChange={setIsPaymentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enregistrer un paiement</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <form onSubmit={(e) => {
              e.preventDefault();
              handlePayment(new FormData(e.currentTarget));
            }}>
              <div className="space-y-4">
                <div>
                  <Label>Étudiant</Label>
                  <div className="font-medium">{selectedStudent.studentName}</div>
                </div>
                <div>
                  <Label>Prochaine tranche</Label>
                  <div className="font-medium">Tranche {selectedStudent.tranchesPaid + 1}</div>
                </div>
                <div>
                  <Label>Montant restant</Label>
                  <div className="font-medium text-red-600">
                    {(selectedStudent.totalFees - selectedStudent.paidAmount).toLocaleString()} FCFA
                  </div>
                </div>
                <div>
                  <Label htmlFor="paidAmount">Montant payé (FCFA)</Label>
                  <Input
                    id="paidAmount"
                    name="paidAmount"
                    type="number"
                    max={selectedStudent.totalFees - selectedStudent.paidAmount}
                    required
                  />
                </div>
              </div>
              <DialogFooter className="mt-6">
                <Button type="submit">
                  <Receipt className="h-4 w-4 mr-2" />
                  Enregistrer et générer le reçu
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog des reçus */}
      <Dialog open={isReceiptsDialog} onOpenChange={setIsReceiptsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reçus de paiement</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div>
                <Label>Étudiant</Label>
                <div className="font-medium">{selectedStudent.studentName}</div>
              </div>
              <div className="space-y-2">
                <Label>Historique des reçus</Label>
                {selectedStudent.receipts.map((receipt) => (
                  <div key={receipt.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Tranche {receipt.tranche}</div>
                      <div className="text-sm text-muted-foreground">
                        {receipt.date} - {receipt.amount.toLocaleString()} FCFA
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {receipt.receiptNumber}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadReceipt(receipt)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PaymentsPage;
