import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleSelection from "./pages/RoleSelection";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import NotFound from "./pages/NotFound";
import StudentMessages from "./pages/student/StudentMessages";
import StudentTests from "./pages/student/StudentTests";
import TeacherTests from "./pages/teacher/TeacherTests";
import Settings from "./pages/Settings";
import Messages from "./pages/Messages";
import Library from "./pages/Library";
import Assignments from "./pages/Assignments";
import TestsReports from "./pages/TestsReports";
import UploadFile from "./pages/UploadFile";
import ChildProgress from "./pages/ChildProgress";
import Attendance from "./pages/Attendance";
import Students from "./pages/Students";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<RoleSelection />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/messages" element={<Messages userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/student/tests" element={<TestsReports userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/student/tests-2" element={<TestsReports userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/student/library" element={<Library userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/student/settings" element={<Settings userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/student/assignments" element={<Assignments userType="student" userName="Martin Ngoni" userRole="Student" />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/tests" element={<TestsReports userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/teacher/students" element={<Students userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/teacher/messages" element={<Messages userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/teacher/upload" element={<UploadFile userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/teacher/settings" element={<Settings userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/teacher/assignments" element={<Assignments userType="teacher" userName="Mr. Pfumo" userRole="Teacher" />} />
          <Route path="/parent" element={<ParentDashboard />} />
          <Route path="/parent/progress" element={<ChildProgress userType="parent" userName="Mr. Kagona" userRole="Parent" />} />
          <Route path="/parent/attendance" element={<Attendance userType="parent" userName="Mr. Kagona" userRole="Parent" />} />
          <Route path="/parent/tests" element={<TestsReports userType="parent" userName="Mr. Kagona" userRole="Parent" />} />
          <Route path="/parent/messages" element={<Messages userType="parent" userName="Mr. Kagona" userRole="Parent" />} />
          <Route path="/parent/settings" element={<Settings userType="parent" userName="Mr. Kagona" userRole="Parent" />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
