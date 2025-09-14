import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp, 
  UserCheck, 
  Users, 
  Calendar,
  School
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface DashboardStats {
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  globalAttendanceRate: number;
  criticalAlerts: number;
  totalClasses: number;
  totalSessions: number;
}

interface ClassStats {
  class: string;
  totalStudents: number;
  presentStudents: number;
  absentStudents: number;
  lateStudents: number;
  attendanceRate: number;
  trend: 'up' | 'down' | 'stable';
}

interface WeeklyTrend {
  day: string;
  present: number;
  absent: number;
  late: number;
  rate: number;
}

const AttendanceDashboard: React.FC = () => {
  const [stats] = useState<DashboardStats>({
    totalStudents: 847,
    presentToday: 756,
    absentToday: 67,
    lateToday: 24,
    globalAttendanceRate: 89.3,
    criticalAlerts: 12,
    totalClasses: 28,
    totalSessions: 156
  });

  const [classStats] = useState<ClassStats[]>([
    {
      class: 'L1 Informatique',
      totalStudents: 32,
      presentStudents: 28,
      absentStudents: 3,
      lateStudents: 1,
      attendanceRate: 87.5,
      trend: 'up'
    },
    {
      class: 'L2 Informatique',
      totalStudents: 28,
      presentStudents: 26,
      absentStudents: 1,
      lateStudents: 1,
      attendanceRate: 92.9,
      trend: 'up'
    },
    {
      class: 'L3 Informatique',
      totalStudents: 25,
      presentStudents: 21,
      absentStudents: 3,
      lateStudents: 1,
      attendanceRate: 84.0,
      trend: 'down'
    },
    {
      class: 'M1 Génie Logiciel',
      totalStudents: 22,
      presentStudents: 18,
      absentStudents: 3,
      lateStudents: 1,
      attendanceRate: 81.8,
      trend: 'down'
    },
    {
      class: 'M2 Génie Logiciel',
      totalStudents: 18,
      presentStudents: 16,
      absentStudents: 1,
      lateStudents: 1,
      attendanceRate: 88.9,
      trend: 'stable'
    }
  ]);

  const [weeklyTrend] = useState<WeeklyTrend[]>([
    { day: 'Lun', present: 756, absent: 67, late: 24, rate: 89.3 },
    { day: 'Mar', present: 742, absent: 78, late: 27, rate: 87.6 },
    { day: 'Mer', present: 768, absent: 52, late: 27, rate: 90.7 },
    { day: 'Jeu', present: 734, absent: 85, late: 28, rate: 86.7 },
    { day: 'Ven', present: 712, absent: 98, late: 37, rate: 84.1 }
  ]);

  const pieData = [
    { name: 'Présents', value: stats.presentToday, color: 'hsl(var(--primary))' },
    { name: 'Absents', value: stats.absentToday, color: 'hsl(var(--destructive))' },
    { name: 'Retards', value: stats.lateToday, color: 'hsl(var(--accent))' },
  ];

  const criticalClasses = classStats.filter(c => c.attendanceRate < 50);
  const warningClasses = classStats.filter(c => c.attendanceRate >= 50 && c.attendanceRate < 75);

  return (
    <div className="space-y-6">
      {/* Statistiques globales principales */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              Total Étudiants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.totalStudents}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Répartis sur {stats.totalClasses} classes
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <UserCheck className="h-4 w-4" />
              Présents Aujourd'hui
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.presentToday}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.lateToday} retards • {stats.absentToday} absents
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              Taux Global
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.globalAttendanceRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.globalAttendanceRate > 85 ? '↗' : stats.globalAttendanceRate > 75 ? '→' : '↘'} 
              {stats.globalAttendanceRate > 85 ? ' Excellent' : stats.globalAttendanceRate > 75 ? ' Correct' : ' Préoccupant'}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <AlertTriangle className="h-4 w-4" />
              Alertes Critiques
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.criticalAlerts}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Taux &lt; 50% de présence
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alertes critiques */}
      {(criticalClasses.length > 0 || warningClasses.length > 0) && (
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Classes à Surveillance Renforcée
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {criticalClasses.length > 0 && (
                <div>
                  <h4 className="font-semibold text-destructive mb-2">Critique (&lt; 50%)</h4>
                  <div className="flex flex-wrap gap-2">
                    {criticalClasses.map(cls => (
                      <Badge key={cls.class} variant="destructive">
                        {cls.class}: {cls.attendanceRate}%
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {warningClasses.length > 0 && (
                <div>
                  <h4 className="font-semibold text-accent mb-2">Avertissement (50-75%)</h4>
                  <div className="flex flex-wrap gap-2">
                    {warningClasses.map(cls => (
                      <Badge key={cls.class} variant="secondary" className="bg-accent/10 text-accent">
                        {cls.class}: {cls.attendanceRate}%
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Graphiques principaux */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tendance Hebdomadaire</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                present: { label: "Présents", color: "hsl(var(--primary))" },
                absent: { label: "Absents", color: "hsl(var(--destructive))" },
                late: { label: "Retards", color: "hsl(var(--accent))" },
                rate: { label: "Taux (%)", color: "hsl(var(--secondary))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="hsl(var(--secondary))" 
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--secondary))", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition Aujourd'hui</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                present: { label: "Présents", color: "hsl(var(--primary))" },
                absent: { label: "Absents", color: "hsl(var(--destructive))" },
                late: { label: "Retards", color: "hsl(var(--accent))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, value, percent }) => 
                      `${name}: ${value} (${(percent * 100).toFixed(1)}%)`
                    }
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performances par classe */}
      <Card>
        <CardHeader>
          <CardTitle>Performance par Classe</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              present: { label: "Présents", color: "hsl(var(--primary))" },
              absent: { label: "Absents", color: "hsl(var(--destructive))" },
              late: { label: "Retards", color: "hsl(var(--accent))" },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="class" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="presentStudents" fill="hsl(var(--primary))" name="Présents" />
                <Bar dataKey="absentStudents" fill="hsl(var(--destructive))" name="Absents" />
                <Bar dataKey="lateStudents" fill="hsl(var(--accent))" name="Retards" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Résumé des classes */}
      <Card>
        <CardHeader>
          <CardTitle>Vue d'Ensemble des Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classStats.map(cls => (
              <Card key={cls.class} className="border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{cls.class}</h3>
                    <Badge 
                      variant={cls.attendanceRate >= 85 ? "default" : cls.attendanceRate >= 75 ? "secondary" : "destructive"}
                    >
                      {cls.attendanceRate}%
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Total étudiants:</span>
                      <span className="font-medium">{cls.totalStudents}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Présents:</span>
                      <span className="font-medium text-primary">{cls.presentStudents}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Absents:</span>
                      <span className="font-medium text-destructive">{cls.absentStudents}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Retards:</span>
                      <span className="font-medium text-accent">{cls.lateStudents}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1 text-xs">
                      {cls.trend === 'up' && <TrendingUp className="h-3 w-3 text-primary" />}
                      {cls.trend === 'down' && <TrendingDown className="h-3 w-3 text-destructive" />}
                      {cls.trend === 'stable' && <span className="w-3 h-3 text-muted-foreground">→</span>}
                      <span className="text-muted-foreground">
                        {cls.trend === 'up' ? 'En amélioration' : 
                         cls.trend === 'down' ? 'En baisse' : 'Stable'}
                      </span>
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

export default AttendanceDashboard;