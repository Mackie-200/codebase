import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

const StudentMessages = () => {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar userType="student" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Messages"
          userName="Martin"
          userRole="Student"
        />
        
        <main className="flex-1 p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="w-5 h-5" />
                <span>Messages</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Your messages will appear here.</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default StudentMessages;