import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  UserPlus,
  Mail,
  Phone,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Eye,
  Edit,
  MoreHorizontal
} from "lucide-react";

interface StudentsProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface Student {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  attendance: number;
  averageScore: number;
  trend: "up" | "down" | "stable";
  status: "active" | "absent" | "late";
  email: string;
  phone: string;
  parentName: string;
  lastActivity: string;
  subjects: string[];
}

const Students = ({ userType, userName, userRole }: StudentsProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const [students] = useState<Student[]>([
    {
      id: "1",
      name: "Martin Ngoni",
      avatar: "MN",
      grade: "Grade 7",
      attendance: 95,
      averageScore: 89,
      trend: "up",
      status: "active",
      email: "martin.ngoni@school.com",
      phone: "+263 77 123 4567",
      parentName: "Mrs. Ngoni",
      lastActivity: "2 hours ago",
      subjects: ["Math", "English", "Science"]
    },
    {
      id: "2",
      name: "Rutendo James",
      avatar: "RJ",
      grade: "Grade 7",
      attendance: 98,
      averageScore: 95,
      trend: "up",
      status: "active",
      email: "rutendo.james@school.com",
      phone: "+263 77 234 5678",
      parentName: "Mr. James",
      lastActivity: "1 hour ago",
      subjects: ["Math", "English", "Science", "Heritage"]
    },
    {
      id: "3",
      name: "Talent Ndoro",
      avatar: "TN",
      grade: "Grade 7",
      attendance: 87,
      averageScore: 82,
      trend: "down",
      status: "late",
      email: "talent.ndoro@school.com",
      phone: "+263 77 345 6789",
      parentName: "Mrs. Ndoro",
      lastActivity: "30 minutes ago",
      subjects: ["Math", "English", "Science"]
    },
    {
      id: "4",
      name: "Elton Kagona",
      avatar: "EK",
      grade: "Grade 7",
      attendance: 78,
      averageScore: 75,
      trend: "down",
      status: "absent",
      email: "elton.kagona@school.com",
      phone: "+263 77 456 7890",
      parentName: "Mr. Kagona",
      lastActivity: "1 day ago",
      subjects: ["Math", "English", "Heritage"]
    },
    {
      id: "5",
      name: "Chipo Mukamuri",
      avatar: "CM",
      grade: "Grade 7",
      attendance: 92,
      averageScore: 88,
      trend: "stable",
      status: "active",
      email: "chipo.mukamuri@school.com",
      phone: "+263 77 567 8901",
      parentName: "Mrs. Mukamuri",
      lastActivity: "45 minutes ago",
      subjects: ["Math", "English", "Science", "Shona"]
    }
  ]);

  const filters = [
    { value: "all", label: "All Students" },
    { value: "active", label: "Active" },
    { value: "absent", label: "Absent" },
    { value: "late", label: "Late" },
    { value: "high_performance", label: "High Performance" },
    { value: "needs_attention", label: "Needs Attention" }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down": return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "absent": return "bg-red-100 text-red-800";
      case "late": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.parentName.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesFilter = true;
    switch (selectedFilter) {
      case "active":
        matchesFilter = student.status === "active";
        break;
      case "absent":
        matchesFilter = student.status === "absent";
        break;
      case "late":
        matchesFilter = student.status === "late";
        break;
      case "high_performance":
        matchesFilter = student.averageScore >= 90;
        break;
      case "needs_attention":
        matchesFilter = student.averageScore < 75 || student.attendance < 85;
        break;
    }
    
    return matchesSearch && matchesFilter;
  });

  const handleContactParent = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    alert(`Contacting ${student?.parentName} about ${student?.name}`);
  };

  const handleViewProfile = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    alert(`Opening profile for ${student?.name}`);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Students"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Class Students</h1>
                <p className="text-gray-600">Manage and monitor your students' progress</p>
              </div>
              <Button className="bg-[#1DB954] hover:bg-[#169944] mt-4 md:mt-0">
                <UserPlus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Students</p>
                      <p className="text-2xl font-bold text-[#1DB954]">{students.length}</p>
                    </div>
                    <UserPlus className="w-8 h-8 text-[#1DB954]" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Present Today</p>
                      <p className="text-2xl font-bold text-green-600">
                        {students.filter(s => s.status === "active").length}
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Absent Today</p>
                      <p className="text-2xl font-bold text-red-600">
                        {students.filter(s => s.status === "absent").length}
                      </p>
                    </div>
                    <AlertCircle className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Class Average</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {Math.round(students.reduce((sum, s) => sum + s.averageScore, 0) / students.length)}%
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search students or parents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
              >
                {filters.map(filter => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map((student) => (
                <Card key={student.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-[#1DB954] text-white">
                            {student.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{student.name}</CardTitle>
                          <p className="text-sm text-gray-600">{student.grade}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(student.status)}>
                        {student.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Attendance</p>
                        <p className="font-medium">{student.attendance}%</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Average Score</p>
                        <div className="flex items-center gap-1">
                          <p className={`font-medium ${getPerformanceColor(student.averageScore)}`}>
                            {student.averageScore}%
                          </p>
                          {getTrendIcon(student.trend)}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Parent Contact</p>
                      <p className="font-medium text-sm">{student.parentName}</p>
                      <p className="text-xs text-gray-500">{student.phone}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Subjects</p>
                      <div className="flex flex-wrap gap-1">
                        {student.subjects.map((subject, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleViewProfile(student.id)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-[#1DB954] hover:bg-[#169944]"
                        onClick={() => handleContactParent(student.id)}
                      >
                        <Mail className="w-4 h-4 mr-1" />
                        Contact
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <UserPlus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
                <p className="text-gray-500">
                  {searchQuery ? "No students match your search criteria." : "No students in this class yet."}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Students;
