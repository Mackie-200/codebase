import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckSquare, CheckCircle, XCircle, Send, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const ParentDashboard = () => {
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageSubject, setMessageSubject] = useState("");
  const [messageContent, setMessageContent] = useState("");
  const [showViewMore, setShowViewMore] = useState(false);

  const academicPerformance = [
    { subject: "Math", score: "88%", status: "good" },
    { subject: "English", score: "82%", status: "good" },
    { subject: "Science", score: "Absent", status: "absent" },
  ];

  const testHistory = [
    { subject: "Maths", score: "88%", date: "23/07/25", status: "Pass" },
    { subject: "English", score: "82%", date: "28/07/25", status: "Pass" },
    { subject: "Science", score: "48%", date: "02/08/25", status: "Missed" },
  ];

  const recentAlerts = [
    "Elton was late 2x this week & on Thursday he did not come to school, is everything ok?",
    "Happy to tell you Elton is improving in reading"
  ];

  const additionalTestHistory = [
    { subject: "Heritage", score: "85%", date: "15/07/25", status: "Pass" },
    { subject: "Shona", score: "79%", date: "12/07/25", status: "Pass" },
    { subject: "Social Science", score: "91%", date: "08/07/25", status: "Pass" },
  ];

  const handleSendMessage = () => {
    if (!messageSubject.trim() || !messageContent.trim()) {
      alert("Please fill in both subject and message content");
      return;
    }
    
    // Here you would typically send the message to backend
    alert(`Message sent to Mr. Pfumo!\nSubject: ${messageSubject}\nMessage: ${messageContent}`);
    
    // Reset form and close modal
    setMessageSubject("");
    setMessageContent("");
    setShowMessageModal(false);
  };

  const handleViewMore = () => {
    setShowViewMore(!showViewMore);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType="parent" />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Mr. Kagona"
          userName="Mr. Kagona"
          userRole="Parent"
        />
        
        <main className="flex-1 p-6">
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, Mr. Kagona</h2>
            <p className="text-gray-600">Here's what's happening with Elton this week.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Academic Performance */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Academic Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {academicPerformance.map((subject, index) => (
                      <div key={index} className="p-4 rounded-lg border text-center">
                        <h4 className="font-medium mb-2">{subject.subject}</h4>
                        <div className="text-2xl font-bold mb-2">
                          {subject.status === 'absent' ? (
                            <span className="text-red-500">{subject.score}</span>
                          ) : (
                            <span className="text-gray-800">{subject.score}</span>
                          )}
                        </div>
                        {subject.status === 'good' && (
                          <CheckCircle className="w-5 h-5 text-triconnect-green mx-auto" />
                        )}
                        {subject.status === 'absent' && (
                          <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Test History */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Test History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-medium">Subject</th>
                          <th className="text-left p-3 font-medium">Score</th>
                          <th className="text-left p-3 font-medium">Date</th>
                          <th className="text-left p-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testHistory.map((test, index) => (
                          <tr key={index} className="border-b">
                            <td className="p-3">{test.subject}</td>
                            <td className="p-3 font-medium">{test.score}</td>
                            <td className="p-3">{test.date}</td>
                            <td className="p-3">
                              <Badge 
                                className={`text-white ${test.status === 'Pass' ? 'bg-triconnect-green' : 'bg-red-500'}`}
                              >
                                {test.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                        {showViewMore && additionalTestHistory.map((test, index) => (
                          <tr key={`additional-${index}`} className="border-b">
                            <td className="p-3">{test.subject}</td>
                            <td className="p-3 font-medium">{test.score}</td>
                            <td className="p-3">{test.date}</td>
                            <td className="p-3">
                              <Badge 
                                className={`text-white ${test.status === 'Pass' ? 'bg-triconnect-green' : 'bg-red-500'}`}
                              >
                                {test.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 text-center">
                    <Button 
                      onClick={handleViewMore}
                      className="bg-primary hover:bg-primary/90 text-white"
                    >
                      {showViewMore ? "View Less" : "View More"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Bottom Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* To-DO List */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle>To-DO List</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-3">
                      <CheckSquare className="w-5 h-5 text-gray-400 mt-0.5" />
                      <span className="text-sm">Sign permission slip for school trip</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle>Upcoming Events</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-medium">Parent-Teacher Meeting</h4>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Attendance */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Attendance</CardTitle>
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

              {/* Recent Alerts & Teacher's Notes */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Recent Alerts & Teacher's Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentAlerts.map((alert, index) => (
                    <div key={index} className="text-sm">
                      <p>{alert}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Message Class Teacher Button */}
              <Button 
                onClick={() => setShowMessageModal(true)}
                className="w-full bg-primary hover:bg-primary/90 text-white h-12"
                size="lg"
              >
                <Send className="w-4 h-4 mr-2" />
                Message Class Teacher
              </Button>
            </div>
          </div>

          {/* Footer Section */}
          <div className="bg-primary rounded-lg p-8 text-center mt-8">
            <div className="text-white space-y-4">
              <div className="flex justify-center space-x-8 text-sm">
                <span>🔒 Privacy Policy</span>
                <span>📄 Terms of Use</span>
                <span>🌐 www.edutrack.co.zw</span>
              </div>
              <div className="flex justify-center space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Message Modal */}
          {showMessageModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Message Class Teacher</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowMessageModal(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="messageSubject">Subject</Label>
                    <Input
                      id="messageSubject"
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      placeholder="Enter message subject..."
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="messageContent">Message</Label>
                    <Textarea
                      id="messageContent"
                      value={messageContent}
                      onChange={(e) => setMessageContent(e.target.value)}
                      placeholder="Type your message to Mr. Pfumo..."
                      rows={4}
                    />
                  </div>
                  
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => setShowMessageModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSendMessage}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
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

export default ParentDashboard;