import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";

const StudentDashboard = () => {
  const subjects = [
    { name: "Mathematics", progress: 85, color: "bg-triconnect-green" },
    { name: "English", progress: 78, color: "bg-triconnect-green" },
    { name: "Science", progress: 92, color: "bg-triconnect-green" },
    { name: "Shona", progress: 75, color: "bg-triconnect-green" },
    { name: "Heritage", progress: 15, color: "bg-red-500" },
  ];

  const assignments = [
    { title: "Math Homework", dueDate: "Due 25 July" },
    { title: "History Essay", dueDate: "Due 28 July" },
    { title: "Science Test", dueDate: "On 1 August" },
  ];

  const notifications = [
    { message: "Results posted for math homework", time: "1hr ago" },
    { message: "New assignment added English Project", time: "3hr ago" },
    { message: "Reminder: Science test on tuesday", time: "1day ago" },
  ];

  const libraryItems = [
    { title: "eBook", hasMore: false },
    { title: "Notes", hasMore: true },
    { title: "Heritage Module 1", hasMore: true },
    { title: "Social Science Notes", hasMore: true },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType="student" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Class - Grade 7"
          userName="Mr. Pfumo"
          userRole="Teacher"
        />
        
        <main className="flex-1 p-6">
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Hi Martin, Ready to learn today?</h2>
            <p className="text-gray-600">Term 2 - July 23, 2025</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* My Subjects */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>My Subjects</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {subjects.map((subject) => (
                    <div key={subject.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{subject.name}</span>
                      </div>
                      <Progress 
                        value={subject.progress} 
                        className={`h-3 ${subject.name === 'Heritage' ? '[&>div]:bg-red-500' : '[&>div]:bg-triconnect-green'}`}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Assignments & Tests */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Assignments & Tests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {assignments.map((assignment, index) => (
                    <div key={index} className="border-l-4 border-gray-300 pl-4">
                      <h4 className="font-medium">{assignment.title}</h4>
                      <p className="text-sm text-gray-500">{assignment.dueDate}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Goals & Achievements */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Goals & Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-triconnect-green rounded-full"></div>
                    <span className="font-medium">Improve math skills</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Calendar */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-2 text-center mb-2">
                    <div className="text-xs font-medium">M</div>
                    <div className="text-xs font-medium">T</div>
                    <div className="text-xs font-medium">W</div>
                    <div className="text-xs font-medium">T</div>
                    <div className="text-xs font-medium">F</div>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((day) => (
                      <div key={day} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        day === 4 ? 'bg-red-500 text-white' : 'bg-triconnect-green text-white'
                      }`}>
                        ✓
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {notifications.map((notification, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.time}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Performance Overview */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Performance Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-24 flex items-end justify-between space-x-1">
                    {[60, 70, 85, 75, 90].map((height, index) => (
                      <div key={index} className="flex-1 flex justify-center">
                        <div 
                          className="bg-triconnect-green w-4 rounded-t-sm"
                          style={{ height: `${(height/100) * 80}px` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Library */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Library</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {libraryItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{item.title}</span>
                      {item.hasMore && <ArrowRight className="w-4 h-4 text-gray-400" />}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Messages */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium">Great job on your science test!</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;