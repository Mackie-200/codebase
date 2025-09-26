import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const TeacherTests = () => {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar userType="teacher" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Tests & Reports"
          userName="Mrs. Johnson"
          userRole="Teacher"
        />
        
        <main className="flex-1 p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Tests & Reports</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Manage tests and view student reports here.</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default TeacherTests;