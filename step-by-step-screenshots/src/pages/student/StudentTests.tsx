import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const StudentTests = () => {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar userType="student" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Tests"
          userName="Martin"
          userRole="Student"
        />
        
        <main className="flex-1 p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Tests & Assignments</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Your tests and assignments will appear here.</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default StudentTests;