import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  AlertTriangle,
  CalendarIcon,
  Download,
  Eye,
  FileText,
  Filter,
  Search,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Users,
  Calendar as CalendarLucide,
  Bell,
  Settings,
  History
} from 'lucide-react';
import { AttendanceSession, AttendanceAlert, Attendance } from '@/types';

// Composants pour les différentes sections
import AttendanceDashboard from '@/components/attendance/AttendanceDashboard';
import AttendanceSessionView from '@/components/attendance/AttendanceSessionView';
import AttendanceReports from '@/components/attendance/AttendanceReports';
import AttendanceAlerts from '@/components/attendance/AttendanceAlerts';
import AttendanceCalendar from '@/components/attendance/AttendanceCalendar';

const AttendancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Supervision des Présences</h1>
        <p className="text-muted-foreground">
          Système complet de gestion et de surveillance des présences étudiantes
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Tableau de Bord
          </TabsTrigger>
          <TabsTrigger value="sessions" className="flex items-center gap-2">
            <UserCheck className="h-4 w-4" />
            Feuilles de Présence
          </TabsTrigger>
          <TabsTrigger value="calendar" className="flex items-center gap-2">
            <CalendarLucide className="h-4 w-4" />
            Vue Calendrier
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Rapports
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Alertes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <AttendanceDashboard />
        </TabsContent>

        <TabsContent value="sessions">
          <AttendanceSessionView />
        </TabsContent>

        <TabsContent value="calendar">
          <AttendanceCalendar />
        </TabsContent>

        <TabsContent value="reports">
          <AttendanceReports />
        </TabsContent>

        <TabsContent value="alerts">
          <AttendanceAlerts />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AttendancePage;