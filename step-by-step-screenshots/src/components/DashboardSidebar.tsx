import { Button } from "@/components/ui/button";
import { TriConnectLogo } from "./TriConnectLogo";
import { 
  Home, 
  Users, 
  MessageSquare, 
  FileText, 
  Upload, 
  Settings, 
  LogOut,
  BookOpen,
  Calendar,
  TrendingUp,
  Library,
  User
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

interface SidebarItem {
  label: string;
  icon: React.ComponentType<any>;
  href: string;
}

interface DashboardSidebarProps {
  userType: "student" | "teacher" | "parent";
}

const sidebarItems = {
  student: [
    { label: "Home", icon: Home, href: "/student" },
    { label: "Tests", icon: FileText, href: "/student/tests" },
    { label: "Messages", icon: MessageSquare, href: "/student/messages" },
    { label: "Tests", icon: FileText, href: "/student/tests-2" },
    { label: "Library", icon: BookOpen, href: "/student/library" },
    { label: "Settings", icon: Settings, href: "/student/settings" },
  ],
  teacher: [
    { label: "Home", icon: Home, href: "/teacher" },
    { label: "Student List", icon: Users, href: "/teacher/students" },
    { label: "Messages", icon: MessageSquare, href: "/teacher/messages" },
    { label: "Tests & Reports", icon: FileText, href: "/teacher/tests" },
    { label: "Upload Tests", icon: Upload, href: "/teacher/upload" },
    { label: "Settings", icon: Settings, href: "/teacher/settings" },
    { label: "Assignments", icon: BookOpen, href: "/teacher/assignments" },
  ],
  parent: [
    { label: "Home", icon: Home, href: "/parent" },
    { label: "Child Progress", icon: TrendingUp, href: "/parent/progress" },
    { label: "Attendance", icon: Calendar, href: "/parent/attendance" },
    { label: "Tests & Reports", icon: FileText, href: "/parent/tests" },
    { label: "Messages", icon: MessageSquare, href: "/parent/messages" },
    { label: "Settings", icon: Settings, href: "/parent/settings" },
  ]
};

export function DashboardSidebar({ userType }: DashboardSidebarProps) {
  const location = useLocation();
  const items = sidebarItems[userType];

  return (
    <div className="w-64 bg-primary text-primary-foreground h-screen flex flex-col">
      <div className="p-6 border-b border-primary-light/20">
        <TriConnectLogo showText={false} />
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link key={item.href} to={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start text-left h-12 ${
                  isActive 
                    ? "bg-primary-light/20 text-white" 
                    : "text-primary-foreground/80 hover:bg-primary-light/10 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-primary-light/20">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-primary-foreground/80 hover:bg-primary-light/10 hover:text-white"
          asChild
        >
          <Link to="/">
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Link>
        </Button>
      </div>
    </div>
  );
}