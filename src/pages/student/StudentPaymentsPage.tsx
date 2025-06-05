
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CreditCard, Download, Calendar, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { format, differenceInDays, parseISO } from 'date-fns';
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
  },
  {
    id: '5',
    type: 'library',
    description: 'Frais de bibliothèque',
    amount: 25000,
    paidAmount: 0,
    dueDate: '2024-05-20T00:00:00Z',
    status: 'overdue',
    semester: 'S2',
    year: '2024'
  }
];

const StudentPaymentsPage: React.FC = () => {
  const [payments] = useState<Payment[]>(mockPayments);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'partial':
        return <Clock className="h-4 w-4" />;
      case 'pending':
        return <Calendar className="h-4 w-4" />;
      case 'overdue':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Payé';
      case 'partial':
        return 'Partiel';
      case 'pending':
        return 'En attente';
      case 'overdue':
        return 'En retard';
      default:
        return status;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tuition':
        return 'Scolarité';
      case 'registration':
        return 'Inscription';
      case 'exam':
        return 'Examen';
      case 'library':
        return 'Bibliothèque';
      case 'activity':
        return 'Activité';
      default:
        return type;
    }
  };

  const getProgressBarColor = (payment: Payment) => {
    const today = new Date();
    const dueDate = parseISO(payment.dueDate);
    const daysUntilDue = differenceInDays(dueDate, today);

    if (payment.status === 'completed') return 'bg-green-500';
    if (payment.status === 'overdue') return 'bg-red-500';
    if (daysUntilDue < 0) return 'bg-red-500';
    if (daysUntilDue < 30) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const downloadReceipt = (paymentId: string, receiptUrl?: string) => {
    if (receiptUrl) {
      console.log(`Téléchargement du reçu: ${receiptUrl}`);
      // Simulation du téléchargement
    }
  };

  // Calculer les statistiques
  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const paidAmount = payments.reduce((sum, p) => sum + p.paidAmount, 0);
  const pendingAmount = totalAmount - paidAmount;
  const completedPayments = payments.filter(p => p.status === 'completed').length;
  const overduePayments = payments.filter(p => p.status === 'overdue').length;

  // Prochaine échéance
  const nextDuePayment = payments
    .filter(p => p.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mes Paiements</h1>
          <p className="text-muted-foreground">
            Suivez vos paiements et téléchargez vos reçus
          </p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total payé</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {paidAmount.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En attente</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {pendingAmount.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paiements complétés</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedPayments}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En retard</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overduePayments}</div>
          </CardContent>
        </Card>
      </div>

      {/* Prochaine échéance */}
      {nextDuePayment && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-800">
              <Calendar className="h-5 w-5" />
              Prochaine échéance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{nextDuePayment.description}</h3>
                <p className="text-sm text-muted-foreground">
                  Échéance: {format(parseISO(nextDuePayment.dueDate), 'PPP', { locale: fr })}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {(nextDuePayment.amount - nextDuePayment.paidAmount).toLocaleString()} FCFA
                </div>
                <Badge className={getStatusColor(nextDuePayment.status)}>
                  {getStatusLabel(nextDuePayment.status)}
                </Badge>
              </div>
            </div>
            
            {nextDuePayment.paidAmount > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progression du paiement</span>
                  <span>{Math.round((nextDuePayment.paidAmount / nextDuePayment.amount) * 100)}%</span>
                </div>
                <Progress 
                  value={(nextDuePayment.paidAmount / nextDuePayment.amount) * 100}
                  className="h-2"
                />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Historique des paiements */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des paiements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <Card key={payment.id} className="border">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{payment.description}</h3>
                        <Badge variant="outline">
                          {getTypeLabel(payment.type)}
                        </Badge>
                        <Badge className={getStatusColor(payment.status)}>
                          {getStatusIcon(payment.status)}
                          <span className="ml-1">{getStatusLabel(payment.status)}</span>
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Montant: </span>
                          {payment.amount.toLocaleString()} FCFA
                        </div>
                        <div>
                          <span className="font-medium">Payé: </span>
                          {payment.paidAmount.toLocaleString()} FCFA
                        </div>
                        <div>
                          <span className="font-medium">Échéance: </span>
                          {format(parseISO(payment.dueDate), 'PPP', { locale: fr })}
                        </div>
                        {payment.paidDate && (
                          <div>
                            <span className="font-medium">Date de paiement: </span>
                            {format(parseISO(payment.paidDate), 'PPP', { locale: fr })}
                          </div>
                        )}
                      </div>

                      {payment.paidAmount > 0 && payment.paidAmount < payment.amount && (
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progression</span>
                            <span>{Math.round((payment.paidAmount / payment.amount) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${getProgressBarColor(payment)}`}
                              style={{ width: `${(payment.paidAmount / payment.amount) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="ml-4">
                      {payment.receiptUrl && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadReceipt(payment.id, payment.receiptUrl)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentPaymentsPage;
