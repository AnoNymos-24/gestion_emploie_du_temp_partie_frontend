import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { DataTable } from '@/components/ui/data-table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  AlertTriangle,
  Bell,
  BellOff,
  Settings,
  Send,
  Eye,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Mail,
  MessageSquare
} from 'lucide-react';
import { AttendanceAlert, NotificationSettings } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface NotificationLog {
  id: string;
  alertId: string;
  studentName: string;
  type: 'email' | 'sms' | 'system';
  recipient: string;
  recipientType: 'administrator' | 'student' | 'parent' | 'teacher';
  sentAt: string;
  status: 'sent' | 'failed' | 'pending';
  message: string;
}

const AttendanceAlerts: React.FC = () => {
  const { toast } = useToast();
  const [alerts] = useState<AttendanceAlert[]>([
    {
      id: '1',
      studentId: 'ETU002',
      studentName: 'Marie Martin',
      class: 'L1 Informatique',
      attendanceRate: 45.2,
      threshold: 50,
      type: 'critical',
      createdAt: '2024-01-15T10:30:00Z',
      isRead: false,
      notificationsSent: ['admin@school.edu', 'marie.martin@student.edu']
    },
    {
      id: '2',
      studentId: 'ETU004',
      studentName: 'Sophie Laurent',
      class: 'L2 Informatique',
      attendanceRate: 68.5,
      threshold: 75,
      type: 'warning',
      createdAt: '2024-01-14T15:20:00Z',
      isRead: true,
      notificationsSent: ['admin@school.edu', 'responsable.l2@school.edu']
    },
    {
      id: '3',
      studentId: 'ETU007',
      studentName: 'Ahmed Benali',
      class: 'L3 Informatique',
      attendanceRate: 42.8,
      threshold: 50,
      type: 'critical',
      createdAt: '2024-01-13T09:15:00Z',
      isRead: false,
      notificationsSent: ['admin@school.edu', 'ahmed.benali@student.edu', 'parent.benali@email.com']
    }
  ]);

  const [notificationLogs] = useState<NotificationLog[]>([
    {
      id: '1',
      alertId: '1',
      studentName: 'Marie Martin',
      type: 'email',
      recipient: 'admin@school.edu',
      recipientType: 'administrator',
      sentAt: '2024-01-15T10:35:00Z',
      status: 'sent',
      message: 'Alerte critique: Taux de présence de 45.2% pour Marie Martin (L1 Informatique)'
    },
    {
      id: '2',
      alertId: '1',
      studentName: 'Marie Martin',
      type: 'email',
      recipient: 'marie.martin@student.edu',
      recipientType: 'student',
      sentAt: '2024-01-15T10:35:00Z',
      status: 'sent',
      message: 'Votre taux de présence est critique (45.2%). Veuillez contacter l\'administration.'
    },
    {
      id: '3',
      alertId: '2',
      studentName: 'Sophie Laurent',
      type: 'email',
      recipient: 'responsable.l2@school.edu',
      recipientType: 'teacher',
      sentAt: '2024-01-14T15:25:00Z',
      status: 'sent',
      message: 'Avertissement: Taux de présence de 68.5% pour Sophie Laurent (L2 Informatique)'
    }
  ]);

  const [settings, setSettings] = useState<NotificationSettings>({
    warningThreshold: 75,
    criticalThreshold: 50,
    examEligibilityThreshold: 75,
    recipients: {
      administrators: true,
      classResponsible: true,
      students: true
    }
  });

  const [selectedAlert, setSelectedAlert] = useState<AttendanceAlert | null>(null);
  const [customMessage, setCustomMessage] = useState('');

  const markAsRead = (alertId: string) => {
    console.log('Marquer comme lu:', alertId);
    toast({
      title: "Alerte marquée comme lue",
      description: "L'alerte a été marquée comme lue.",
    });
  };

  const deleteAlert = (alertId: string) => {
    console.log('Supprimer alerte:', alertId);
    toast({
      title: "Alerte supprimée",
      description: "L'alerte a été supprimée avec succès.",
    });
  };

  const sendCustomNotification = () => {
    if (!selectedAlert || !customMessage.trim()) return;
    
    console.log('Envoi notification personnalisée:', {
      alertId: selectedAlert.id,
      message: customMessage
    });
    
    toast({
      title: "Notification envoyée",
      description: "La notification personnalisée a été envoyée avec succès.",
    });
    
    setCustomMessage('');
    setSelectedAlert(null);
  };

  const updateSettings = () => {
    console.log('Mise à jour des paramètres:', settings);
    toast({
      title: "Paramètres mis à jour",
      description: "Les seuils d'alerte ont été mis à jour avec succès.",
    });
  };

  const getAlertIcon = (type: 'warning' | 'critical') => {
    return type === 'critical' ? 
      <AlertTriangle className="h-4 w-4 text-destructive" /> :
      <AlertTriangle className="h-4 w-4 text-accent" />;
  };

  const getStatusIcon = (status: 'sent' | 'failed' | 'pending') => {
    switch (status) {
      case 'sent': return <CheckCircle className="h-4 w-4 text-primary" />;
      case 'failed': return <XCircle className="h-4 w-4 text-destructive" />;
      case 'pending': return <Clock className="h-4 w-4 text-accent" />;
    }
  };

  const getTypeIcon = (type: 'email' | 'sms' | 'system') => {
    switch (type) {
      case 'email': return <Mail className="h-4 w-4" />;
      case 'sms': return <MessageSquare className="h-4 w-4" />;
      case 'system': return <Bell className="h-4 w-4" />;
    }
  };

  const alertColumns = [
    {
      header: 'Type',
      accessorKey: 'type' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <div className="flex items-center gap-2">
          {getAlertIcon(alert.type)}
          <Badge variant={alert.type === 'critical' ? "destructive" : "secondary"}>
            {alert.type === 'critical' ? 'Critique' : 'Avertissement'}
          </Badge>
        </div>
      )
    },
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <div>
          <div className="font-medium">{alert.studentName}</div>
          <div className="text-sm text-muted-foreground">{alert.class}</div>
        </div>
      )
    },
    {
      header: 'Taux de Présence',
      accessorKey: 'attendanceRate' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <div>
          <Badge variant={alert.attendanceRate < 50 ? "destructive" : "secondary"}>
            {alert.attendanceRate}%
          </Badge>
          <div className="text-sm text-muted-foreground">
            Seuil: {alert.threshold}%
          </div>
        </div>
      )
    },
    {
      header: 'Date',
      accessorKey: 'createdAt' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <div className="text-sm">
          {format(new Date(alert.createdAt), 'dd/MM/yyyy à HH:mm', { locale: fr })}
        </div>
      )
    },
    {
      header: 'Statut',
      accessorKey: 'isRead' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <Badge variant={alert.isRead ? "outline" : "default"}>
          {alert.isRead ? 'Lu' : 'Non lu'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessorKey: 'id' as keyof AttendanceAlert,
      cell: (alert: AttendanceAlert) => (
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSelectedAlert(alert)}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Détails de l'Alerte</DialogTitle>
                <DialogDescription>
                  {alert.studentName} - {alert.class}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label className="font-semibold">Type d'alerte</Label>
                    <div className="flex items-center gap-2 mt-1">
                      {getAlertIcon(alert.type)}
                      <span className="capitalize">{alert.type === 'critical' ? 'Critique' : 'Avertissement'}</span>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="font-semibold">Taux de présence</Label>
                    <div className="mt-1">
                      <Badge variant={alert.attendanceRate < 50 ? "destructive" : "secondary"}>
                        {alert.attendanceRate}% (seuil: {alert.threshold}%)
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="font-semibold">Date de création</Label>
                    <div className="mt-1 text-sm">
                      {format(new Date(alert.createdAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="font-semibold">Notifications envoyées</Label>
                    <div className="mt-1 text-sm">
                      {alert.notificationsSent.length} destinataire(s)
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label className="font-semibold">Destinataires notifiés</Label>
                  <div className="mt-2 space-y-1">
                    {alert.notificationsSent.map((recipient, index) => (
                      <div key={index} className="text-sm p-2 bg-muted rounded">
                        {recipient}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Label className="font-semibold">Envoyer une notification personnalisée</Label>
                  <Textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Saisir un message personnalisé..."
                    className="mt-2"
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedAlert(null)}>
                  Fermer
                </Button>
                {!alert.isRead && (
                  <Button variant="outline" onClick={() => markAsRead(alert.id)}>
                    Marquer comme lu
                  </Button>
                )}
                <Button onClick={sendCustomNotification} disabled={!customMessage.trim()}>
                  <Send className="h-4 w-4 mr-2" />
                  Envoyer
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          
          {!alert.isRead && (
            <Button variant="outline" size="sm" onClick={() => markAsRead(alert.id)}>
              <CheckCircle className="h-4 w-4" />
            </Button>
          )}
          
          <Button variant="outline" size="sm" onClick={() => deleteAlert(alert.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const logColumns = [
    {
      header: 'Type',
      accessorKey: 'type' as keyof NotificationLog,
      cell: (log: NotificationLog) => (
        <div className="flex items-center gap-2">
          {getTypeIcon(log.type)}
          <span className="capitalize">{log.type}</span>
        </div>
      )
    },
    {
      header: 'Étudiant',
      accessorKey: 'studentName' as keyof NotificationLog,
    },
    {
      header: 'Destinataire',
      accessorKey: 'recipient' as keyof NotificationLog,
      cell: (log: NotificationLog) => (
        <div>
          <div className="font-medium">{log.recipient}</div>
          <div className="text-sm text-muted-foreground capitalize">{log.recipientType}</div>
        </div>
      )
    },
    {
      header: 'Statut',
      accessorKey: 'status' as keyof NotificationLog,
      cell: (log: NotificationLog) => (
        <div className="flex items-center gap-2">
          {getStatusIcon(log.status)}
          <Badge variant={log.status === 'sent' ? "default" : log.status === 'failed' ? "destructive" : "secondary"}>
            {log.status === 'sent' ? 'Envoyé' : log.status === 'failed' ? 'Échec' : 'En cours'}
          </Badge>
        </div>
      )
    },
    {
      header: 'Date',
      accessorKey: 'sentAt' as keyof NotificationLog,
      cell: (log: NotificationLog) => (
        <div className="text-sm">
          {format(new Date(log.sentAt), 'dd/MM/yyyy à HH:mm', { locale: fr })}
        </div>
      )
    }
  ];

  const criticalAlerts = alerts.filter(alert => alert.type === 'critical');
  const warningAlerts = alerts.filter(alert => alert.type === 'warning');
  const unreadAlerts = alerts.filter(alert => !alert.isRead);

  return (
    <div className="space-y-6">
      {/* Vue d'ensemble */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium">Alertes Critiques</span>
            </div>
            <div className="text-2xl font-bold text-destructive">{criticalAlerts.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">Avertissements</span>
            </div>
            <div className="text-2xl font-bold text-accent">{warningAlerts.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <BellOff className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Non Lues</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{unreadAlerts.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Send className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Notifications</span>
            </div>
            <div className="text-2xl font-bold text-primary">{notificationLogs.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Paramètres des alertes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configuration des Alertes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h4 className="font-semibold">Seuils d'Alerte</h4>
              
              <div className="space-y-2">
                <Label>Avertissement (%)</Label>
                <Input
                  type="number"
                  value={settings.warningThreshold}
                  onChange={(e) => setSettings(prev => ({
                    ...prev, 
                    warningThreshold: parseInt(e.target.value) || 0
                  }))}
                  max={100}
                  min={0}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Critique (%)</Label>
                <Input
                  type="number"
                  value={settings.criticalThreshold}
                  onChange={(e) => setSettings(prev => ({
                    ...prev, 
                    criticalThreshold: parseInt(e.target.value) || 0
                  }))}
                  max={100}
                  min={0}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Admissibilité Examens (%)</Label>
                <Input
                  type="number"
                  value={settings.examEligibilityThreshold}
                  onChange={(e) => setSettings(prev => ({
                    ...prev, 
                    examEligibilityThreshold: parseInt(e.target.value) || 0
                  }))}
                  max={100}
                  min={0}
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Destinataires des Notifications</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Administrateurs</Label>
                  <Switch
                    checked={settings.recipients.administrators}
                    onCheckedChange={(checked) => setSettings(prev => ({
                      ...prev,
                      recipients: { ...prev.recipients, administrators: checked }
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Responsables de Classe</Label>
                  <Switch
                    checked={settings.recipients.classResponsible}
                    onCheckedChange={(checked) => setSettings(prev => ({
                      ...prev,
                      recipients: { ...prev.recipients, classResponsible: checked }
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Étudiants Concernés</Label>
                  <Switch
                    checked={settings.recipients.students}
                    onCheckedChange={(checked) => setSettings(prev => ({
                      ...prev,
                      recipients: { ...prev.recipients, students: checked }
                    }))}
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end mt-6">
            <Button onClick={updateSettings}>
              <Settings className="h-4 w-4 mr-2" />
              Sauvegarder les Paramètres
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Liste des alertes */}
      <Card>
        <CardHeader>
          <CardTitle>Alertes Actives</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            columns={alertColumns} 
            data={alerts}
            searchable
          />
        </CardContent>
      </Card>

      {/* Journal des notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Journal des Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            columns={logColumns} 
            data={notificationLogs}
            searchable
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceAlerts;