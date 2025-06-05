
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Download, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Payment {
  id: string;
  type: 'tuition' | 'registration' | 'exam' | 'library' | 'activity';
  description: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  paidDate?: string;
  status: 'completed' | 'partial' | 'pending' | 'overdue';
  receiptUrl?: string;
  semester: string;
  year: string;
}

const mockPayments: Payment[] = [
  {
    id: '1',
    type: 'tuition',
    description: 'Frais de scolarité - Semestre 2',
    amount: 500000,
    paidAmount: 500000,
    dueDate: '2024-03-01T00:00:00Z',
    paidDate: '2024-02-28T10:30:00Z',
    status: 'completed',
    receiptUrl: '/receipts/payment-1.pdf',
    semester: 'S2',
    year: '2024'
  },
  {
    id: '2',
    type: 'registration',
    description: 'Frais d\'inscription annuelle',
    amount: 150000,
    paidAmount: 150000,
    dueDate: '2024-01-15T00:00:00Z',
    paidDate: '2024-01-10T14:20:00Z',
    status: 'completed',
    receiptUrl: '/receipts/payment-2.pdf',
    semester: 'S1',
    year: '2024'
  },
  {
    id: '3',
    type: 'tuition',
    description: 'Frais de scolarité - Semestre 3',
    amount: 500000,
    paidAmount: 300000,
    dueDate: '2024-07-01T00:00:00Z',
    status: 'partial',
    semester: 'S3',
    year: '2024'
  },
  {
    id: '4',
    type: 'exam',
    description: 'Frais d\'examen final',
    amount: 50000,
    paidAmount: 0,
    dueDate: '2024-06-15T00:00:00Z',
    status: 'pending',
    semester: 'S2',
    year: '2024'
  }
];

const StudentPaymentsPage: React.FC = () => {
  const [payments] = useState<Payment[]>(mockPayments);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'partial': return <Clock className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Payé';
      case 'partial': return 'Partiel';
      case 'pending': return 'En attente';
      case 'overdue': return 'En retard';
      default: return status;
    }
  };

  const downloadReceipt = (paymentId: string, receiptUrl?: string) => {
    if (receiptUrl) {
      console.log(`Téléchargement du reçu: ${receiptUrl}`);
    }
  };

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const paidAmount = payments.reduce((sum, p) => sum + p.paidAmount, 0);
  const pendingAmount = totalAmount - paidAmount;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mes Paiements</h1>
        <p className="text-muted-foreground">
          Suivez vos paiements et téléchargez vos reçus
        </p>
      </div>

      {/* Résumé simplifié */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Total payé
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {paidAmount.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              En attente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {pendingAmount.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalAmount.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste simplifiée des paiements */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des paiements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {payments.map(payment => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium">{payment.description}</h3>
                    <Badge className={getStatusColor(payment.status)}>
                      {getStatusIcon(payment.status)}
                      <span className="ml-1">{getStatusLabel(payment.status)}</span>
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Échéance: {format(parseISO(payment.dueDate), 'dd/MM/yyyy', { locale: fr })}
                    {payment.paidDate && (
                      <span className="ml-4">
                        Payé le: {format(parseISO(payment.paidDate), 'dd/MM/yyyy', { locale: fr })}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="text-right mr-4">
                  <div className="font-bold">
                    {payment.paidAmount.toLocaleString()} / {payment.amount.toLocaleString()} FCFA
                  </div>
                  {payment.paidAmount < payment.amount && (
                    <div className="text-sm text-muted-foreground">
                      Reste: {(payment.amount - payment.paidAmount).toLocaleString()} FCFA
                    </div>
                  )}
                </div>
                
                {payment.receiptUrl && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => downloadReceipt(payment.id, payment.receiptUrl)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Reçu
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentPaymentsPage;
