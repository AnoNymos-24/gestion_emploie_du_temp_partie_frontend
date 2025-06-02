
import React from 'react';
import { Users, BookOpen, GraduationCap, CreditCard, Bell, Calendar, FileText, UserCheck } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUsers, mockAcademicPrograms, mockGrades, mockPayments, mockEvents, mockArticles, mockAttendance, mockMessages } from '@/data/mockData';
import { useAuth } from '@/components/AuthContext';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  // Sample activities (in a real app, this would come from an API)
  const recentActivities = [
    {
      id: '1',
      user: 'Admin User',
      action: 'added a new learning resource',
      time: '2 hours ago',
      icon: <BookOpen className="h-4 w-4" />
    },
    {
      id: '2',
      user: 'Teacher One',
      action: 'updated student grades',
      time: '4 hours ago',
      icon: <GraduationCap className="h-4 w-4" />
    },
    {
      id: '3',
      user: 'Parent One',
      action: 'sent a message to Teacher One',
      time: '1 day ago',
      icon: <Bell className="h-4 w-4" />
    },
    {
      id: '4',
      user: 'Admin User',
      action: 'added a new event',
      time: '2 days ago',
      icon: <Calendar className="h-4 w-4" />
    }
  ];

  // Calculate some basic stats
  const totalStudents = mockUsers.filter(u => u.role === 'student').length;
  const totalTeachers = mockUsers.filter(u => u.role === 'teacher').length;
  const totalPrograms = mockAcademicPrograms.length;
  const totalArticles = mockArticles.length;
  const upcomingEvents = mockEvents.filter(e => new Date(e.startDate) > new Date()).length;
  const unreadMessages = mockMessages.filter(m => !m.read).length;
  const totalPayments = mockPayments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = mockPayments.filter(p => p.status === 'pending').length;
  const attendanceRate = Math.round(mockAttendance.filter(a => a.status === 'present').length / mockAttendance.length * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold px-0">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.name}!</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Students" 
          value={totalStudents} 
          description="Active enrollments" 
          icon={<Users className="h-5 w-5" />} 
          trend={{
            value: 12,
            isPositive: true
          }} 
        />
        <StatsCard 
          title="Teachers" 
          value={totalTeachers} 
          description="Faculty members" 
          icon={<GraduationCap className="h-5 w-5" />} 
          trend={{
            value: 5,
            isPositive: true
          }} 
        />
        <StatsCard 
          title="Academic Programs" 
          value={totalPrograms} 
          description="Active programs" 
          icon={<BookOpen className="h-5 w-5" />} 
        />
        <StatsCard 
          title="Payment Revenue" 
          value={`$${totalPayments}`} 
          description={`${pendingPayments} pending payments`} 
          icon={<CreditCard className="h-5 w-5" />} 
          trend={{
            value: 8,
            isPositive: true
          }} 
        />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Attendance Rate" 
          value={`${attendanceRate}%`} 
          description="Average attendance" 
          icon={<UserCheck className="h-5 w-5" />} 
          trend={{
            value: 3,
            isPositive: true
          }} 
        />
        <StatsCard 
          title="Articles" 
          value={totalArticles} 
          description="Published content" 
          icon={<FileText className="h-5 w-5" />} 
        />
        <StatsCard 
          title="Upcoming Events" 
          value={upcomingEvents} 
          description="Scheduled events" 
          icon={<Calendar className="h-5 w-5" />} 
        />
        <StatsCard 
          title="Unread Messages" 
          value={unreadMessages} 
          description="New communications" 
          icon={<Bell className="h-5 w-5" />} 
          trend={{
            value: 24,
            isPositive: false
          }} 
        />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <RecentActivity activities={recentActivities} />
        
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <div className="grid grid-cols-2 gap-2">
              <Card className="p-4 cursor-pointer hover:bg-muted/50 transition">
                <div className="flex flex-col items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Add User</span>
                </div>
              </Card>
              <Card className="p-4 cursor-pointer hover:bg-muted/50 transition">
                <div className="flex flex-col items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Send Notice</span>
                </div>
              </Card>
              <Card className="p-4 cursor-pointer hover:bg-muted/50 transition">
                <div className="flex flex-col items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Add Event</span>
                </div>
              </Card>
              <Card className="p-4 cursor-pointer hover:bg-muted/50 transition">
                <div className="flex flex-col items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Add Resource</span>
                </div>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
