
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import Layout from "./components/layout/Layout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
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
            
            {/* Protected routes */}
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
              
              {/* Add other routes as they are implemented */}
              <Route path="/messages" element={<div className="p-4"><h1 className="text-2xl font-bold">Messages Page</h1><p className="mt-2">This page is under development.</p></div>} />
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
