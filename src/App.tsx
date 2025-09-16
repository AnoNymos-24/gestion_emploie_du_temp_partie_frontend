import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as SonnerToaster } from 'sonner';
import AdminSetupForm from './components/setup/AdminSetupForm';

// Import des layouts
import Layout from './components/layout/Layout';
import TeacherLayout from './components/layout/TeacherLayout';
import StudentLayout from './components/layout/StudentLayout';

// Import des pages admin
import DashboardPage from './pages/DashboardPage';
import UsersManagementPage from './pages/UsersManagementPage';
import UserDetailsPage from './pages/UserDetailsPage';
import UserFormPage from './pages/UserFormPage';
import ArticlesPage from './pages/ArticlesPage';
import MessagesPage from './pages/MessagesPage';
import TimetableManagementPage from './pages/TimetableManagementPage';
import EventsPage from './pages/EventsPage';
import LearningResourcesPage from './pages/LearningResourcesPage';
import AcademicProgramsPage from './pages/AcademicProgramsPage';
import ApplicationsReviewPage from './pages/ApplicationsReviewPage';
import ClasseFiliereManagementPage from './pages/ClasseFiliereManagementPage';
import StaticContentPage from './pages/StaticContentPage';
import TreasuryPage from './pages/finance/TreasuryPage';
import TrackingPage from './pages/finance/TrackingPage';
import FinanceSettingsPage from './pages/finance/FinanceSettingsPage';
import TreasuryManagementPage from './pages/finance/TreasuryManagementPage';
import AccountingJournalPage from './pages/finance/AccountingJournalPage';
import FinancialSettingsPage from './pages/finance/FinancialSettingsPage';
import GradesPage from './pages/GradesPage';
import GradesManagementPage from './pages/GradesManagementPage';
import GradeReportsPage from './pages/GradeReportsPage';
import FilesPage from './pages/FilesPage';
import AttendancePage from './pages/AttendancePage';

// Import des pages de paramètres
import SettingsPage from './pages/SettingsPage';
import AccountManagePage from './pages/settings/AccountManagePage';
import AccountAdministrationPage from './pages/settings/AccountAdministrationPage';
import AccountListPage from './pages/settings/AccountListPage';
import EstablishmentSettingsPage from './pages/settings/EstablishmentSettingsPage';

// Import des pages publiques
import Index from './pages/Index';
import LoginPage from './pages/LoginPage';
import PreEnrollmentPage from './pages/PreEnrollmentPage';
import PreEnrollmentSuccessPage from './pages/PreEnrollmentSuccessPage';
import EventRegistrationPage from './pages/EventRegistrationPage';
import SubjectsManagementPage from './pages/SubjectsManagementPage';
import NotFoundPage from './pages/NotFoundPage';

// Import des pages enseignant
import TeacherLoginPage from './pages/teacher/TeacherLoginPage';
import TeacherDashboardPage from './pages/teacher/TeacherDashboardPage';
import TeacherStudentsPage from './pages/teacher/TeacherStudentsPage';
import TeacherPlanningPage from './pages/teacher/TeacherPlanningPage';
import TeacherMessagesPage from './pages/teacher/TeacherMessagesPage';
import TeacherResourcesPage from './pages/teacher/TeacherResourcesPage';
import TeacherSchedulePage from './pages/teacher/TeacherSchedulePage';
import TeacherAttendancePage from './pages/teacher/TeacherAttendancePage';
import TeacherGradesPage from './pages/teacher/TeacherGradesPage';
import TeacherCurriculumPage from './pages/teacher/TeacherCurriculumPage';
import TeacherStatisticsPage from './pages/teacher/TeacherStatisticsPage';

// Import des pages étudiant
import StudentLoginPage from './pages/StudentLoginPage';
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import StudentProfilePage from './pages/student/StudentProfilePage';
import StudentTimetablePage from './pages/student/StudentTimetablePage';
import StudentNotificationsPage from './pages/student/StudentNotificationsPage';
import StudentGradesPage from './pages/student/StudentGradesPage';
import StudentPaymentsPage from './pages/student/StudentPaymentsPage';
import StudentResourcesPage from './pages/student/StudentResourcesPage';

function App() {
  const [isAdminSetupComplete, setIsAdminSetupComplete] = useState<boolean>(false);

  useEffect(() => {
    // Vérifier si la configuration admin est déjà faite
    const adminSetup = localStorage.getItem('admin_setup_complete');
    setIsAdminSetupComplete(adminSetup === 'true');
  }, []);

  const handleAdminSetupComplete = (adminData: any) => {
    // Sauvegarder les données admin (ici en localStorage, mais vous pourriez utiliser une API)
    localStorage.setItem('admin_data', JSON.stringify(adminData));
    localStorage.setItem('admin_setup_complete', 'true');
    setIsAdminSetupComplete(true);
  };

  // Si la configuration admin n'est pas terminée, afficher le formulaire
  if (!isAdminSetupComplete) {
    return <AdminSetupForm onComplete={handleAdminSetupComplete} />;
  }

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Routes publiques */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/pre-enrollment" element={<PreEnrollmentPage />} />
            <Route path="/pre-enrollment/success" element={<PreEnrollmentSuccessPage />} />
            <Route path="/events/:id/register" element={<EventRegistrationPage />} />
            
            {/* Routes enseignant */}
            <Route path="/teacher/login" element={<TeacherLoginPage />} />
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route path="dashboard" element={<TeacherDashboardPage />} />
              <Route path="students" element={<TeacherStudentsPage />} />
              <Route path="planning" element={<TeacherPlanningPage />} />
              <Route path="messages" element={<TeacherMessagesPage />} />
              <Route path="resources" element={<TeacherResourcesPage />} />
              <Route path="schedule" element={<TeacherSchedulePage />} />
              <Route path="attendance" element={<TeacherAttendancePage />} />
              <Route path="grades" element={<TeacherGradesPage />} />
              <Route path="curriculum" element={<TeacherCurriculumPage />} />
              <Route path="statistics" element={<TeacherStatisticsPage />} />
            </Route>
            
            {/* Routes étudiant */}
            <Route path="/student/login" element={<StudentLoginPage />} />
            <Route path="/student" element={<StudentLayout />}>
              <Route path="dashboard" element={<StudentDashboardPage />} />
              <Route path="profile" element={<StudentProfilePage />} />
              <Route path="timetable" element={<StudentTimetablePage />} />
              <Route path="notifications" element={<StudentNotificationsPage />} />
              <Route path="grades" element={<StudentGradesPage />} />
              <Route path="payments" element={<StudentPaymentsPage />} />
              <Route path="resources" element={<StudentResourcesPage />} />
            </Route>
            
            {/* Routes admin avec layout */}
            <Route path="/" element={<Layout />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="users" element={<UsersManagementPage />} />
              <Route path="users/:id" element={<UserDetailsPage />} />
              <Route path="users/add" element={<UserFormPage />} />
              <Route path="users/edit/:id" element={<UserFormPage />} />
              <Route path="articles" element={<ArticlesPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="timetables" element={<TimetableManagementPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="learning-resources" element={<LearningResourcesPage />} />
              <Route path="academic-programs" element={<AcademicProgramsPage />} />
              <Route path="subjects-management" element={<SubjectsManagementPage />} />
              <Route path="applications-review" element={<ApplicationsReviewPage />} />
              <Route path="classes-filieres" element={<ClasseFiliereManagementPage />} />
              <Route path="website-content/static-content" element={<StaticContentPage />} />
              <Route path="finance/treasury" element={<TreasuryPage />} />
              <Route path="finance/treasury-management" element={<TreasuryManagementPage />} />
              <Route path="finance/tracking" element={<TrackingPage />} />
              <Route path="finance/accounting-journal" element={<AccountingJournalPage />} />
              <Route path="finance/settings" element={<FinanceSettingsPage />} />
              <Route path="finance/financial-settings" element={<FinancialSettingsPage />} />
              <Route path="grades" element={<GradesPage />} />
              <Route path="grades-management" element={<GradesManagementPage />} />
              <Route path="grade-reports" element={<GradeReportsPage />} />
              <Route path="files" element={<FilesPage />} />
              <Route path="attendance" element={<AttendancePage />} />
              
              {/* Routes des paramètres */}
              <Route path="settings" element={<SettingsPage />} />
              <Route path="settings/account/manage" element={<AccountManagePage />} />
              <Route path="settings/account/administration" element={<AccountAdministrationPage />} />
              <Route path="settings/account/list" element={<AccountListPage />} />
              <Route path="settings/establishment" element={<EstablishmentSettingsPage />} />
            </Route>
            
            {/* Route 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          
          <Toaster />
          <SonnerToaster />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;