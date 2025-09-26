import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  Clock, 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Filter,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface AssignmentsProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  assignedDate: string;
  status: "pending" | "submitted" | "graded" | "overdue";
  grade?: number;
  maxGrade: number;
  attachments: string[];
  submissionFile?: string;
  feedback?: string;
  priority: "high" | "medium" | "low";
}

const Assignments = ({ userType, userName, userRole }: AssignmentsProps) => {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [assignments] = useState<Assignment[]>([
    {
      id: "1",
      title: "Mathematics Problem Set 5",
      subject: "Mathematics",
      description: "Complete exercises 1-20 from Chapter 5: Algebraic Expressions. Show all working steps.",
      dueDate: "2024-03-15",
      assignedDate: "2024-03-01",
      status: "pending",
      maxGrade: 100,
      attachments: ["math_chapter5.pdf", "formula_sheet.pdf"],
      priority: "high"
    },
    {
      id: "2",
      title: "English Essay: My Future Goals",
      subject: "English",
      description: "Write a 500-word essay about your future goals and aspirations. Include proper grammar and structure.",
      dueDate: "2024-03-20",
      assignedDate: "2024-03-05",
      status: "submitted",
      maxGrade: 50,
      submissionFile: "my_future_goals.docx",
      priority: "medium"
    },
    {
      id: "3",
      title: "Science Lab Report",
      subject: "Science",
      description: "Write a detailed lab report on the photosynthesis experiment conducted in class.",
      dueDate: "2024-03-10",
      assignedDate: "2024-02-25",
      status: "graded",
      grade: 42,
      maxGrade: 50,
      submissionFile: "photosynthesis_report.pdf",
      feedback: "Excellent work! Your observations were detailed and conclusions were well-supported.",
      priority: "medium"
    },
    {
      id: "4",
      title: "Heritage Project",
      subject: "Heritage",
      description: "Research and present on a traditional Zimbabwean cultural practice. Include historical context.",
      dueDate: "2024-02-28",
      assignedDate: "2024-02-10",
      status: "overdue",
      maxGrade: 75,
      attachments: ["heritage_guidelines.pdf"],
      priority: "high"
    },
    {
      id: "5",
      title: "Shona Oral Presentation",
      subject: "Shona",
      description: "Prepare a 5-minute oral presentation about your family traditions in Shona.",
      dueDate: "2024-03-25",
      assignedDate: "2024-03-08",
      status: "pending",
      maxGrade: 40,
      priority: "low"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "submitted": return "bg-blue-100 text-blue-800";
      case "graded": return "bg-green-100 text-green-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-4 h-4" />;
      case "submitted": return <Upload className="w-4 h-4" />;
      case "graded": return <CheckCircle className="w-4 h-4" />;
      case "overdue": return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-l-red-500";
      case "medium": return "border-l-yellow-500";
      case "low": return "border-l-green-500";
      default: return "border-l-gray-500";
    }
  };

  const tabs = [
    { id: "all", label: "All Assignments", count: assignments.length },
    { id: "pending", label: "Pending", count: assignments.filter(a => a.status === "pending").length },
    { id: "submitted", label: "Submitted", count: assignments.filter(a => a.status === "submitted").length },
    { id: "graded", label: "Graded", count: assignments.filter(a => a.status === "graded").length },
    { id: "overdue", label: "Overdue", count: assignments.filter(a => a.status === "overdue").length }
  ];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesTab = selectedTab === "all" || assignment.status === selectedTab;
    const matchesSearch = assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         assignment.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleSubmitAssignment = (assignmentId: string) => {
    alert(`Opening submission form for assignment: ${assignmentId}`);
  };

  const handleViewFeedback = (assignmentId: string) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    if (assignment?.feedback) {
      alert(`Feedback: ${assignment.feedback}`);
    }
  };

  const calculateDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Assignments"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">My Assignments</h1>
                <p className="text-gray-600">Track and manage your assignments</p>
              </div>
              {userType === "teacher" && (
                <Button className="bg-[#1DB954] hover:bg-[#169944]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Assignment
                </Button>
              )}
            </div>

            {/* Search and Filters */}
            <div className="mb-6">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search assignments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 max-w-md"
                />
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      selectedTab === tab.id
                        ? 'border-[#1DB954] text-[#1DB954]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                    <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Assignments List */}
            <div className="space-y-4">
              {filteredAssignments.map((assignment) => {
                const daysUntilDue = calculateDaysUntilDue(assignment.dueDate);
                
                return (
                  <Card key={assignment.id} className={`border-l-4 ${getPriorityColor(assignment.priority)}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-lg">{assignment.title}</CardTitle>
                            <Badge variant="outline">{assignment.subject}</Badge>
                            <Badge className={getStatusColor(assignment.status)}>
                              {getStatusIcon(assignment.status)}
                              <span className="ml-1 capitalize">{assignment.status}</span>
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{assignment.description}</p>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Due: {new Date(assignment.dueDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {daysUntilDue > 0 ? `${daysUntilDue} days left` : 
                               daysUntilDue === 0 ? 'Due today' : 
                               `${Math.abs(daysUntilDue)} days overdue`}
                            </span>
                            {assignment.grade !== undefined && (
                              <span className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                Grade: {assignment.grade}/{assignment.maxGrade}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {assignment.grade !== undefined && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#1DB954] mb-1">
                              {Math.round((assignment.grade / assignment.maxGrade) * 100)}%
                            </div>
                            <Progress 
                              value={(assignment.grade / assignment.maxGrade) * 100} 
                              className="w-20"
                            />
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {assignment.attachments.length > 0 && (
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <FileText className="w-4 h-4" />
                              {assignment.attachments.length} attachment(s)
                            </div>
                          )}
                          {assignment.submissionFile && (
                            <div className="flex items-center gap-2 text-sm text-green-600">
                              <Upload className="w-4 h-4" />
                              Submitted: {assignment.submissionFile}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          {assignment.status === "pending" && (
                            <Button 
                              size="sm"
                              onClick={() => handleSubmitAssignment(assignment.id)}
                              className="bg-[#1DB954] hover:bg-[#169944]"
                            >
                              Submit Assignment
                            </Button>
                          )}
                          {assignment.status === "graded" && assignment.feedback && (
                            <Button 
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewFeedback(assignment.id)}
                            >
                              View Feedback
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {filteredAssignments.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No assignments found
                </h3>
                <p className="text-gray-500">
                  {selectedTab === "all" ? "You don't have any assignments yet." : `No ${selectedTab} assignments found.`}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Assignments;
