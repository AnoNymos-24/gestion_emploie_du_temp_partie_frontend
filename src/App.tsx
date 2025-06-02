
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import Layout from "./components/layout/Layout";
import StudentLayout from "./components/layout/StudentLayout";
import TeacherLayout from "./components/layout/TeacherLayout";
import LoginPage from "./pages/LoginPage";
import StudentLoginPage from "./pages/StudentLoginPage";
import TeacherLoginPage from "./pages/teacher/TeacherLoginPage";
import DashboardPage from "./pages/DashboardPage";
import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import StudentProfilePage from "./pages/student/StudentProfilePage";
import StudentTimetablePage from "./pages/student/StudentTimetablePage";
import TeacherDashboardPage from "./pages/teacher/TeacherDashboardPage";
import AcademicProgramsPage from "./pages/AcademicProgramsPage";
import LearningResourcesPage from "./pages/LearningResourcesPage";
import NotFoundPage from "./pages/NotFoundPage";
import ArticlesPage from "./pages/ArticlesPage";
import ClasseFiliereManagementPage from "./pages/ClasseFiliereManagementPage";
import TimetableManagementPage from "./pages/TimetableManagementPage";
import EventsPage from "./pages/EventsPage";
import EventRegistrationPage from "./pages/EventRegistrationPage";
import ApplicationsReviewPage from "./pages/ApplicationsReviewPage";
import PreEnrollmentPage from "./pages/PreEnrollmentPage";
import PreEnrollmentSuccessPage from "./pages/PreEnrollmentSuccessPage";
import UsersManagementPage from "./pages/UsersManagementPage";
import UserFormPage from "./pages/UserFormPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import MessagesPage from "./pages/MessagesPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/register/:eventId" element={<EventRegistrationPage />} />
            <Route path="/pre-enrollment" element={<PreEnrollmentPage />} />
            <Route path="/pre-enrollment-success" element={<PreEnrollmentSuccessPage />} />
            
            {/* Redirect root to dashboard or login */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Auth routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/student/login" element={<StudentLoginPage />} />
            <Route path="/teacher/login" element={<TeacherLoginPage />} />
            
            {/* Teacher routes */}
            <Route element={<TeacherLayout />}>
              <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} />
              <Route path="/teacher/students" element={<div className="p-4"><h1 className="text-2xl font-bold">Mes Étudiants</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/assignments" element={<div className="p-4"><h1 className="text-2xl font-bold">Devoirs & TD</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/practicals" element={<div className="p-4"><h1 className="text-2xl font-bold">Travaux Pratiques</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/makeup-exams" element={<div className="p-4"><h1 className="text-2xl font-bold">Rattrapages</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/messages" element={<div className="p-4"><h1 className="text-2xl font-bold">Messagerie</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/resources" element={<div className="p-4"><h1 className="text-2xl font-bold">Ressources</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/schedule" element={<div className="p-4"><h1 className="text-2xl font-bold">Emploi du Temps</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/attendance" element={<div className="p-4"><h1 className="text-2xl font-bold">Présences</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/grades" element={<div className="p-4"><h1 className="text-2xl font-bold">Notes</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/curriculum" element={<div className="p-4"><h1 className="text-2xl font-bold">Programme</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/teacher/statistics" element={<div className="p-4"><h1 className="text-2xl font-bold">Statistiques</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
            </Route>
            
            {/* Student routes */}
            <Route element={<StudentLayout />}>
              <Route path="/student/dashboard" element={<StudentDashboardPage />} />
              <Route path="/student/profile" element={<StudentProfilePage />} />
              <Route path="/student/timetable" element={<StudentTimetablePage />} />
              <Route path="/student/notifications" element={<div className="p-4"><h1 className="text-2xl font-bold">Notifications</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/events" element={<div className="p-4"><h1 className="text-2xl font-bold">Événements</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/grades" element={<div className="p-4"><h1 className="text-2xl font-bold">Résultats Académiques</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/attendance" element={<div className="p-4"><h1 className="text-2xl font-bold">Fiche de Présence</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/payments" element={<div className="p-4"><h1 className="text-2xl font-bold">Paiements</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/resources" element={<div className="p-4"><h1 className="text-2xl font-bold">Ressources Pédagogiques</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
              <Route path="/student/reports" element={<div className="p-4"><h1 className="text-2xl font-bold">Bulletins</h1><p className="mt-2">Cette page est en cours de développement.</p></div>} />
            </Route>
            
            {/* Admin Protected routes */}
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/academic-programs" element={<AcademicProgramsPage />} />
              <Route path="/learning-resources" element={<LearningResourcesPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/website-content/classes" element={<ClasseFiliereManagementPage />} />
              <Route path="/timetables" element={<TimetableManagementPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/applications-review" element={<ApplicationsReviewPage />} />
              
              {/* User Management routes */}
              <Route path="/users" element={<UsersManagementPage />} />
              <Route path="/users/add" element={<UserFormPage />} />
              <Route path="/users/edit/:id" element={<UserFormPage />} />
              <Route path="/users/:id" element={<UserDetailsPage />} />
              
              {/* Messages route */}
              <Route path="/messages" element={<MessagesPage />} />
              
              {/* Add other routes as they are implemented */}
              <Route path="/social-media" element={<div className="p-4"><h1 className="text-2xl font-bold">Social Media Page</h1><p className="mt-2">This page is under development.</p></div>} />
              <Route path="/website-content" element={<div className="p-4"><h1 className="text-2xl font-bold">Website Content Page</h1><p className="mt-2">This page is under development.</p></div>} />
              <Route path="/payments" element={<div className="p-4"><h1 className="text-2xl font-bold">Payments Page</h1><p className="mt-2">This page is under development.</p></div>} />
              <Route path="/grades" element={<div className="p-4"><h1 className="text-2xl font-bold">Grades Page</h1><p className="mt-2">This page is under development.</p></div>} />
              <Route path="/files" element={<div className="p-4"><h1 className="text-2xl font-bold">Files Page</h1><p className="mt-2">This page is under development.</p></div>} />
              <Route path="/attendance" element={<div className="p-4"><h1 className="text-2xl font-bold">Attendance Page</h1><p className="mt-2">This page is under development.</p></div>} />
            </Route>
            
            {/* 404 route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
