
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
import { CreditCard, Edit, Receipt, Plus, Download } from 'lucide-react';
import { toast } from 'sonner';

interface TuitionFee {
  id: string;
  cycle: string;
  amount: number;
  year: string;
}

interface StudentPayment {
  id: string;
  studentName: string;
  studentId: string;
  cycle: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'partial' | 'completed';
  receiptNumber?: string;
}

const mockTuitionFees: TuitionFee[] = [
  { id: '1', cycle: 'Licence', amount: 500000, year: '2024' },
  { id: '2', cycle: 'Master', amount: 750000, year: '2024' },
  { id: '3', cycle: 'Ingénierie', amount: 800000, year: '2024' },
  { id: '4', cycle: 'Doctorat', amount: 900000, year: '2024' },
];

const mockStudentPayments: StudentPayment[] = [
  {
    id: '1',
    studentName: 'Jean Dupont',
    studentId: 'ETU001',
    cycle: 'Licence',
    amount: 500000,
    paidAmount: 500000,
    dueDate: '2024-03-01',
    paidDate: '2024-02-28',
    status: 'completed',
    receiptNumber: 'REC-2024-001'
  },
  {
    id: '2',
    studentName: 'Marie Martin',
    studentId: 'ETU002',
    cycle: 'Master',
    amount: 750000,
    paidAmount: 400000,
    dueDate: '2024-06-01',
    status: 'partial'
  },
];

const PaymentsPage: React.FC = () => {
  const [tuitionFees, setTuitionFees] = useState<TuitionFee[]>(mockTuitionFees);
  const [studentPayments, setStudentPayments] = useState<StudentPayment[]>(mockStudentPayments);
  const [isEditingFee, setIsEditingFee] = useState(false);
  const [isUpdatingPayment, setIsUpdatingPayment] = useState(false);
  const [selectedFee, setSelectedFee] = useState<TuitionFee | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<StudentPayment | null>(null);

  const handleEditFee = (fee: TuitionFee) => {
    setSelectedFee(fee);
    setIsEditingFee(true);
  };

  const handleSaveFee = (formData: FormData) => {
    const cycle = formData.get('cycle') as string;
    const amount = parseFloat(formData.get('amount') as string);
    const year = formData.get('year') as string;

    if (selectedFee) {
      setTuitionFees(prev => prev.map(fee => 
        fee.id === selectedFee.id 
          ? { ...fee, cycle, amount, year }
          : fee
      ));
      toast.success('Frais de scolarité mis à jour');
    } else {
      const newFee: TuitionFee = {
        id: Date.now().toString(),
        cycle,
        amount,
        year
      };
      setTuitionFees(prev => [...prev, newFee]);
      toast.success('Frais de scolarité ajouté');
    }
    setIsEditingFee(false);
    setSelectedFee(null);
  };

  const handleUpdatePayment = (formData: FormData) => {
    const paidAmount = parseFloat(formData.get('paidAmount') as string);
    
    if (selectedPayment) {
      const receiptNumber = `REC-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const updatedPayment = {
        ...selectedPayment,
        paidAmount: selectedPayment.paidAmount + paidAmount,
        paidDate: new Date().toISOString().split('T')[0],
        receiptNumber,
        status: (selectedPayment.paidAmount + paidAmount >= selectedPayment.amount) ? 'completed' as const : 'partial' as const
      };

      setStudentPayments(prev => prev.map(payment => 
        payment.id === selectedPayment.id ? updatedPayment : payment
      ));

      // Simulate PDF receipt generation
      generateReceipt(updatedPayment, paidAmount);
      toast.success('Paiement enregistré et reçu généré');
    }
    setIsUpdatingPayment(false);
    setSelectedPayment(null);
  };

  const generateReceipt = (payment: StudentPayment, amount: number) => {
    console.log(`Génération du reçu PDF pour ${payment.studentName} - Montant: ${amount} FCFA`);
    // Ici, on pourrait intégrer une bibliothèque comme jsPDF pour générer le PDF
  };

  const downloadReceipt = (payment: StudentPayment) => {
    if (payment.receiptNumber) {
      console.log(`Téléchargement du reçu ${payment.receiptNumber}`);
      toast.success('Téléchargement du reçu en cours...');
    }
  };

  const tuitionColumns = [
    {
      header: 'Cycle',
      accessorKey: 'cycle' as keyof TuitionFee,
    },
    {
      header: 'Montant',
      accessorKey: 'amount' as keyof TuitionFee,
      cell: (fee: TuitionFee) => `${fee.amount.toLocaleString()} FCFA`
    },
    {
      header: 'Année',
      accessorKey: 'year' as keyof TuitionFee,
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof TuitionFee,
      cell: (fee: TuitionFee) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleEditFee(fee)}
        >
          <Edit className="h-4 w-4 mr-1" />
          Modifier
        </Button>
      )
    }
  ];

  const paymentColumns = [
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof StudentPayment,
      cell: (payment: StudentPayment) => (
        <div>
          <div className="font-medium">{payment.studentName}</div>
          <div className="text-sm text-muted-foreground">{payment.studentId}</div>
        </div>
      )
    },
    {
      header: 'Cycle',
      accessorKey: 'cycle' as keyof StudentPayment,
    },
    {
      header: 'Montant',
      accessorKey: 'amount' as keyof StudentPayment,
      cell: (payment: StudentPayment) => (
        <div>
          <div>{payment.paidAmount.toLocaleString()} / {payment.amount.toLocaleString()} FCFA</div>
          {payment.paidAmount < payment.amount && (
            <div className="text-sm text-red-600">
              Reste: {(payment.amount - payment.paidAmount).toLocaleString()} FCFA
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Statut',
      accessorKey: 'status' as keyof StudentPayment,
      cell: (payment: StudentPayment) => {
        const colors = {
          completed: 'bg-green-100 text-green-800',
          partial: 'bg-yellow-100 text-yellow-800',
          pending: 'bg-red-100 text-red-800'
        };
        const labels = {
          completed: 'Payé',
          partial: 'Partiel',
          pending: 'En attente'
        };
        return <Badge className={colors[payment.status]}>{labels[payment.status]}</Badge>;
      }
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof StudentPayment,
      cell: (payment: StudentPayment) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedPayment(payment);
              setIsUpdatingPayment(true);
            }}
          >
            <CreditCard className="h-4 w-4 mr-1" />
            Paiement
          </Button>
          {payment.receiptNumber && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadReceipt(payment)}
            >
              <Download className="h-4 w-4 mr-1" />
              Reçu
            </Button>
          )}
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

      {/* Frais de scolarité */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Frais de scolarité par cycle</CardTitle>
            <Dialog open={isEditingFee} onOpenChange={setIsEditingFee}>
              <DialogTrigger asChild>
                <Button onClick={() => {
                  setSelectedFee(null);
                  setIsEditingFee(true);
                }}>
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter des frais
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {selectedFee ? 'Modifier les frais' : 'Ajouter des frais'}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveFee(new FormData(e.currentTarget));
                }}>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cycle">Cycle</Label>
                      <Select name="cycle" defaultValue={selectedFee?.cycle}>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un cycle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Licence">Licence</SelectItem>
                          <SelectItem value="Master">Master</SelectItem>
                          <SelectItem value="Ingénierie">Ingénierie</SelectItem>
                          <SelectItem value="Doctorat">Doctorat</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="amount">Montant (FCFA)</Label>
                      <Input
                        id="amount"
                        name="amount"
                        type="number"
                        defaultValue={selectedFee?.amount}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="year">Année</Label>
                      <Input
                        id="year"
                        name="year"
                        defaultValue={selectedFee?.year || new Date().getFullYear()}
                        required
                      />
                    </div>
                  </div>
                  <DialogFooter className="mt-6">
                    <Button type="submit">
                      {selectedFee ? 'Modifier' : 'Ajouter'}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <DataTable columns={tuitionColumns} data={tuitionFees} />
        </CardContent>
      </Card>

      {/* Paiements des étudiants */}
      <Card>
        <CardHeader>
          <CardTitle>Paiements des étudiants</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={paymentColumns} data={studentPayments} searchable />
        </CardContent>
      </Card>

      {/* Dialog de mise à jour de paiement */}
      <Dialog open={isUpdatingPayment} onOpenChange={setIsUpdatingPayment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enregistrer un paiement</DialogTitle>
          </DialogHeader>
          {selectedPayment && (
            <form onSubmit={(e) => {
              e.preventDefault();
              handleUpdatePayment(new FormData(e.currentTarget));
            }}>
              <div className="space-y-4">
                <div>
                  <Label>Étudiant</Label>
                  <div className="font-medium">{selectedPayment.studentName}</div>
                </div>
                <div>
                  <Label>Montant restant</Label>
                  <div className="font-medium text-red-600">
                    {(selectedPayment.amount - selectedPayment.paidAmount).toLocaleString()} FCFA
                  </div>
                </div>
                <div>
                  <Label htmlFor="paidAmount">Montant payé (FCFA)</Label>
                  <Input
                    id="paidAmount"
                    name="paidAmount"
                    type="number"
                    max={selectedPayment.amount - selectedPayment.paidAmount}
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
    </div>
  );
};

export default PaymentsPage;
