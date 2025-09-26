import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Plus,
  Filter,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface TestsReportsProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface TestResult {
  id: string;
  testName: string;
  subject: string;
  date: string;
  score: number;
  maxScore: number;
  percentage: number;
  grade: string;
  status: "completed" | "pending" | "missed";
  feedback?: string;
  averageScore?: number;
  rank?: number;
  totalStudents?: number;
}

interface Report {
  id: string;
  title: string;
  type: "progress" | "attendance" | "performance" | "summary";
  period: string;
  generatedDate: string;
  description: string;
  fileSize: string;
}

const TestsReports = ({ userType, userName, userRole }: TestsReportsProps) => {
  const [selectedTab, setSelectedTab] = useState("tests");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const [testResults] = useState<TestResult[]>([
    {
      id: "1",
      testName: "Algebra Test 1",
      subject: "Mathematics",
      date: "2024-03-01",
      score: 85,
      maxScore: 100,
      percentage: 85,
      grade: "A",
      status: "completed",
      feedback: "Excellent work on algebraic expressions. Keep practicing word problems.",
      averageScore: 78,
      rank: 3,
      totalStudents: 35
    },
    {
      id: "2",
      testName: "Grammar Assessment",
      subject: "English",
      date: "2024-02-28",
      score: 42,
      maxScore: 50,
      percentage: 84,
      grade: "A",
      status: "completed",
      feedback: "Good understanding of grammar rules. Work on punctuation.",
      averageScore: 38,
      rank: 5,
      totalStudents: 35
    },
    {
      id: "3",
      testName: "Photosynthesis Quiz",
      subject: "Science",
      date: "2024-02-25",
      score: 0,
      maxScore: 30,
      percentage: 0,
      grade: "F",
      status: "missed",
      feedback: "Please see me to arrange a makeup test.",
      averageScore: 24,
      totalStudents: 35
    },
    {
      id: "4",
      testName: "Cultural Heritage Test",
      subject: "Heritage",
      date: "2024-03-05",
      score: 68,
      maxScore: 80,
      percentage: 85,
      grade: "A",
      status: "completed",
      feedback: "Great knowledge of Zimbabwean traditions. Excellent essay responses.",
      averageScore: 62,
      rank: 2,
      totalStudents: 35
    },
    {
      id: "5",
      testName: "Midterm Exam",
      subject: "Mathematics",
      date: "2024-03-15",
      score: 0,
      maxScore: 150,
      percentage: 0,
      grade: "Pending",
      status: "pending",
      totalStudents: 35
    }
  ]);

  const [reports] = useState<Report[]>([
    {
      id: "1",
      title: "Monthly Progress Report - February 2024",
      type: "progress",
      period: "February 2024",
      generatedDate: "2024-03-01",
      description: "Comprehensive progress report covering all subjects for February",
      fileSize: "2.4 MB"
    },
    {
      id: "2",
      title: "Attendance Report - Term 1",
      type: "attendance",
      period: "Term 1 2024",
      generatedDate: "2024-02-28",
      description: "Detailed attendance record for the first term",
      fileSize: "1.2 MB"
    },
    {
      id: "3",
      title: "Performance Analysis - Q1 2024",
      type: "performance",
      period: "Q1 2024",
      generatedDate: "2024-03-01",
      description: "Performance trends and analysis across all subjects",
      fileSize: "3.1 MB"
    },
    {
      id: "4",
      title: "Academic Summary Report",
      type: "summary",
      period: "2024 Academic Year",
      generatedDate: "2024-03-01",
      description: "Overall academic performance summary and recommendations",
      fileSize: "1.8 MB"
    }
  ]);

  const subjects = ["all", "Mathematics", "English", "Science", "Heritage", "Shona", "Social Science"];

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A": return "bg-green-100 text-green-800";
      case "B": return "bg-blue-100 text-blue-800";
      case "C": return "bg-yellow-100 text-yellow-800";
      case "D": return "bg-orange-100 text-orange-800";
      case "F": return "bg-red-100 text-red-800";
      case "Pending": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "missed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case "progress": return "bg-blue-100 text-blue-800";
      case "attendance": return "bg-green-100 text-green-800";
      case "performance": return "bg-purple-100 text-purple-800";
      case "summary": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredTests = testResults.filter(test => {
    const matchesSearch = test.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === "all" || test.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const filteredReports = reports.filter(report => 
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateOverallPerformance = () => {
    const completedTests = testResults.filter(test => test.status === "completed");
    if (completedTests.length === 0) return 0;
    
    const totalPercentage = completedTests.reduce((sum, test) => sum + test.percentage, 0);
    return Math.round(totalPercentage / completedTests.length);
  };

  const handleDownloadReport = (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    alert(`Downloading: ${report?.title}`);
  };

  const handleViewTest = (testId: string) => {
    alert(`Opening test details for: ${testId}`);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Tests & Reports"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            
            {/* Performance Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Overall Performance</p>
                      <p className="text-2xl font-bold text-[#1DB954]">{calculateOverallPerformance()}%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-[#1DB954]" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Tests Completed</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {testResults.filter(t => t.status === "completed").length}
                      </p>
                    </div>
                    <FileText className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Pending Tests</p>
                      <p className="text-2xl font-bold text-yellow-600">
                        {testResults.filter(t => t.status === "pending").length}
                      </p>
                    </div>
                    <Calendar className="w-8 h-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Average Rank</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {Math.round(testResults.filter(t => t.rank).reduce((sum, t) => sum + (t.rank || 0), 0) / testResults.filter(t => t.rank).length) || 0}
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Tests & Reports</h1>
                <p className="text-gray-600">View your test results and download reports</p>
              </div>
              {userType === "teacher" && (
                <Button className="bg-[#1DB954] hover:bg-[#169944]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Test
                </Button>
              )}
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setSelectedTab("tests")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    selectedTab === "tests"
                      ? 'border-[#1DB954] text-[#1DB954]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Test Results
                </button>
                <button
                  onClick={() => setSelectedTab("reports")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    selectedTab === "reports"
                      ? 'border-[#1DB954] text-[#1DB954]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Reports
                </button>
              </nav>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder={`Search ${selectedTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {selectedTab === "tests" && (
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                >
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>
                      {subject === "all" ? "All Subjects" : subject}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Content */}
            {selectedTab === "tests" ? (
              <div className="space-y-4">
                {filteredTests.map((test) => (
                  <Card key={test.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-lg">{test.testName}</CardTitle>
                            <Badge variant="outline">{test.subject}</Badge>
                            <Badge className={getStatusColor(test.status)}>
                              {test.status}
                            </Badge>
                            {test.status === "completed" && (
                              <Badge className={getGradeColor(test.grade)}>
                                Grade: {test.grade}
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(test.date).toLocaleDateString()}
                            </span>
                            {test.status === "completed" && (
                              <>
                                <span>Score: {test.score}/{test.maxScore}</span>
                                {test.rank && (
                                  <span>Rank: {test.rank}/{test.totalStudents}</span>
                                )}
                              </>
                            )}
                          </div>
                          
                          {test.feedback && (
                            <p className="text-sm text-gray-600 italic">"{test.feedback}"</p>
                          )}
                        </div>
                        
                        {test.status === "completed" && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#1DB954] mb-1">
                              {test.percentage}%
                            </div>
                            <Progress value={test.percentage} className="w-20" />
                            {test.averageScore && (
                              <p className="text-xs text-gray-500 mt-1">
                                Class avg: {Math.round((test.averageScore / test.maxScore) * 100)}%
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex justify-end">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleViewTest(test.id)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredReports.map((report) => (
                  <Card key={report.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{report.title}</CardTitle>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={getReportTypeColor(report.type)}>
                              {report.type}
                            </Badge>
                            <span className="text-sm text-gray-500">{report.period}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>Generated: {new Date(report.generatedDate).toLocaleDateString()}</span>
                            <span>Size: {report.fileSize}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleDownloadReport(report.id)}
                          className="flex-1 bg-[#1DB954] hover:bg-[#169944]"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Empty State */}
            {((selectedTab === "tests" && filteredTests.length === 0) || 
              (selectedTab === "reports" && filteredReports.length === 0)) && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No {selectedTab} found
                </h3>
                <p className="text-gray-500">
                  {selectedTab === "tests" ? "No test results match your criteria." : "No reports available for download."}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default TestsReports;
