import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TrendingUp, TrendingDown, AlertCircle, Plus, X, Save } from "lucide-react";

const TeacherDashboard = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [testTitle, setTestTitle] = useState("");
  const [testDescription, setTestDescription] = useState("");

  const studentPerformance = [
    { 
      name: "Martin Ngoni", 
      score: 89, 
      status: "improving", 
      trend: "up",
      avatar: "MN"
    },
    { 
      name: "Rutendo James", 
      score: 95, 
      status: "excellent", 
      trend: "up",
      avatar: "RJ"
    },
    { 
      name: "Talent Ndoro", 
      score: 82, 
      status: "slipping", 
      trend: "down",
      avatar: "TN"
    },
    { 
      name: "Martin Ngoni", 
      score: 89, 
      status: "fail to submit", 
      trend: "warning",
      avatar: "MN"
    },
  ];

  const testResults = [
    { subject: "Maths", avgScore: "95%", students: 35 },
    { subject: "English", avgScore: "88%", students: "" },
    { subject: "Shona", avgScore: "82%", students: "" },
    { subject: "Heritage", avgScore: "79%", students: "" },
  ];

  const inboxMessages = [
    { message: "Message from Mr. Kagona: Elton was sick yesterday", time: "5 minutes ago", from: "parent" },
    { message: "Message from Mr. Kagona: Please update me on Elton's progress", time: "15 minutes ago", from: "parent" },
    { message: "Absent note for Elton", time: "30 minutes ago", from: "admin" },
    { message: "Meeting reminder", time: "1 hour ago", from: "admin" },
    { message: "Admin", time: "Today we are hosting ....", from: "admin" },
  ];

  const handleCreateTest = () => {
    if (!testTitle.trim()) {
      alert("Please enter a test title");
      return;
    }
    
    // Here you would typically save the test to backend
    alert(`Test created successfully!\nTitle: ${testTitle}\nDescription: ${testDescription}`);
    
    // Reset form and close modal
    setTestTitle("");
    setTestDescription("");
    setShowCreateModal(false);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType="teacher" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Class - Grade 7"
          userName="Mr. Pfumo"
          userRole="Teacher"
        />
        
        <main className="flex-1 p-6">
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, Mr. Pfumo</h2>
            <p className="text-gray-600">Here's today classroom overview.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Student Performance */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Student Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {studentPerformance.map((student, index) => (
                      <div key={index} className="p-4 rounded-lg border">
                        <div className="flex items-center space-x-3 mb-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-gray-600 text-white text-sm">
                              {student.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-medium">{student.name}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge 
                                className={`text-xs text-white ${
                                  student.trend === 'up' ? 'bg-triconnect-green' : 
                                  student.trend === 'down' ? 'bg-orange-500' : 
                                  'bg-red-500'
                                }`}
                              >
                                {student.score}%
                              </Badge>
                              <span className="text-sm text-gray-500">{student.status}</span>
                              {student.trend === 'up' && <TrendingUp className="w-4 h-4 text-triconnect-green" />}
                              {student.trend === 'down' && <TrendingDown className="w-4 h-4 text-orange-500" />}
                              {student.trend === 'warning' && <AlertCircle className="w-4 h-4 text-red-500" />}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500">Latest score</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Test Results Overview */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Test Results Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-medium">Subject</th>
                          <th className="text-left p-3 font-medium">Avg Score</th>
                          <th className="text-left p-3 font-medium"># of Student</th>
                          <th className="text-left p-3 font-medium">Date</th>
                          <th className="text-left p-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testResults.map((result, index) => (
                          <tr key={index} className="border-b">
                            <td className="p-3">{result.subject}</td>
                            <td className="p-3 font-medium">{result.avgScore}</td>
                            <td className="p-3">{result.students}</td>
                            <td className="p-3"></td>
                            <td className="p-3"></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Inbox */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Inbox</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {inboxMessages.map((message, index) => (
                    <div key={index} className={`p-3 rounded-lg ${
                      message.from === 'parent' ? 'bg-green-50 border-l-4 border-green-400' : 'bg-blue-50'
                    }`}>
                      <p className="text-sm font-medium">{message.message}</p>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-xs text-gray-500">{message.time}</p>
                        {message.from === 'parent' && (
                          <Badge className="bg-green-100 text-green-800 text-xs">Parent Message</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Reports & Analytics */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Reports & Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">Download class performance reports</p>
                  <div className="h-24 flex items-end justify-between space-x-1">
                    {[85, 90, 88, 92, 87].map((height, index) => (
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

              {/* Create Test Button */}
              <Button 
                onClick={() => setShowCreateModal(true)}
                className="w-full bg-primary hover:bg-primary/90 text-white h-12"
                size="lg"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Test
              </Button>
            </div>
          </div>

          {/* Create Test Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Create New Test</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCreateModal(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="testTitle">Test Title</Label>
                    <Input
                      id="testTitle"
                      value={testTitle}
                      onChange={(e) => setTestTitle(e.target.value)}
                      placeholder="Enter test title..."
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="testDescription">Description (Optional)</Label>
                    <Textarea
                      id="testDescription"
                      value={testDescription}
                      onChange={(e) => setTestDescription(e.target.value)}
                      placeholder="Enter test description..."
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => setShowCreateModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateTest}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Create Test
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;