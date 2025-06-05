
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, Clock, Users, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface TeacherStats {
  totalHours: number;
  hoursThisWeek: number;
  hoursThisMonth: number;
  absenceHours: number;
  classesAssigned: number;
  studentsTotal: number;
}

const TeacherStatisticsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<string>('month');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  // Mock data - would come from API
  const stats: TeacherStats = {
    totalHours: 120,
    hoursThisWeek: 18,
    hoursThisMonth: 72,
    absenceHours: 4,
    classesAssigned: 3,
    studentsTotal: 85
  };

  const weeklyHours = [
    { name: 'Sem 1', hours: 16, planned: 18 },
    { name: 'Sem 2', hours: 18, planned: 18 },
    { name: 'Sem 3', hours: 14, planned: 18 },
    { name: 'Sem 4', hours: 18, planned: 18 },
    { name: 'Sem 5', hours: 16, planned: 18 }
  ];

  const monthlyTrend = [
    { name: 'Jan', heures: 68, absences: 2 },
    { name: 'Fév', heures: 72, absences: 1 },
    { name: 'Mar', heures: 70, absences: 3 },
    { name: 'Avr', heures: 75, absences: 0 },
    { name: 'Mai', heures: 72, absences: 4 }
  ];

  const subjectDistribution = [
    { name: 'Mathématiques', hours: 45, color: '#3B82F6' },
    { name: 'Algorithmique', hours: 35, color: '#10B981' },
    { name: 'Bases de données', hours: 28, color: '#F59E0B' }
  ];

  const attendanceRate = ((stats.totalHours - stats.absenceHours) / stats.totalHours) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Statistiques</h1>
          <p className="text-gray-600">Suivi de vos heures de travail et présences</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Période d'analyse</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une période" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Cette semaine</SelectItem>
                <SelectItem value="month">Ce mois</SelectItem>
                <SelectItem value="semester">Ce semestre</SelectItem>
                <SelectItem value="year">Cette année</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Toutes les matières" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les matières</SelectItem>
                <SelectItem value="math">Mathématiques</SelectItem>
                <SelectItem value="algo">Algorithmique</SelectItem>
                <SelectItem value="db">Bases de données</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Heures</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalHours}h</div>
            <p className="text-xs text-muted-foreground">
              +12h par rapport au mois dernier
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cette Semaine</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.hoursThisWeek}h</div>
            <p className="text-xs text-muted-foreground">
              Sur 18h planifiées
            </p>
            <Progress value={(stats.hoursThisWeek / 18) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Taux de Présence</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendanceRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.absenceHours}h d'absence ce mois
            </p>
            <Progress value={attendanceRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Étudiants Total</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.studentsTotal}</div>
            <p className="text-xs text-muted-foreground">
              Répartis sur {stats.classesAssigned} classes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Hours Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Heures Hebdomadaires</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="planned" fill="#E5E7EB" name="Planifiées" />
                <Bar dataKey="hours" fill="#3B82F6" name="Réalisées" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Répartition par Matière</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={subjectDistribution}
                  dataKey="hours"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({name, hours}) => `${name}: ${hours}h`}
                >
                  {subjectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Évolution Mensuelle</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="heures" 
                stroke="#3B82F6" 
                strokeWidth={3}
                name="Heures travaillées"
              />
              <Line 
                type="monotone" 
                dataKey="absences" 
                stroke="#EF4444" 
                strokeWidth={2}
                name="Heures d'absence"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Détails par Matière</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectDistribution.map((subject) => (
                <div key={subject.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: subject.color }}
                    />
                    <span className="font-medium">{subject.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{subject.hours}h</div>
                    <div className="text-sm text-gray-600">
                      {((subject.hours / stats.totalHours) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alertes et Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 text-yellow-800 rounded-lg">
                <AlertTriangle className="h-5 w-5" />
                <div>
                  <div className="font-medium">Objectif hebdomadaire</div>
                  <div className="text-sm">18h/18h cette semaine</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 text-green-800 rounded-lg">
                <CheckCircle className="h-5 w-5" />
                <div>
                  <div className="font-medium">Présence excellente</div>
                  <div className="text-sm">96.7% de présence ce mois</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-800 rounded-lg">
                <TrendingUp className="h-5 w-5" />
                <div>
                  <div className="font-medium">Progression positive</div>
                  <div className="text-sm">+12h par rapport au mois dernier</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherStatisticsPage;
