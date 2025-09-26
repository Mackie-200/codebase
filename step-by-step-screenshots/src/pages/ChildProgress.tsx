import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  BookOpen,
  Award,
  Target,
  BarChart3,
  Download,
  Filter
} from "lucide-react";

interface ChildProgressProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface SubjectProgress {
  subject: string;
  currentGrade: number;
  previousGrade: number;
  trend: "up" | "down" | "stable";
  assignments: number;
  completedAssignments: number;
  nextTest: string;
  teacherComment: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "academic" | "behavior" | "participation";
  icon: string;
}

interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  status: "in_progress" | "completed" | "overdue";
}

const ChildProgress = ({ userType, userName, userRole }: ChildProgressProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState("current_term");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const childName = "Elton"; // This would typically come from props or context

  const [subjectProgress] = useState<SubjectProgress[]>([
    {
      subject: "Mathematics",
      currentGrade: 85,
      previousGrade: 78,
      trend: "up",
      assignments: 12,
      completedAssignments: 10,
      nextTest: "2024-03-20",
      teacherComment: "Elton is showing excellent improvement in algebra. Keep up the good work!"
    },
    {
      subject: "English",
      currentGrade: 82,
      previousGrade: 85,
      trend: "down",
      assignments: 8,
      completedAssignments: 7,
      nextTest: "2024-03-18",
      teacherComment: "Good writing skills, but needs to work on grammar and punctuation."
    },
    {
      subject: "Science",
      currentGrade: 48,
      previousGrade: 52,
      trend: "down",
      assignments: 10,
      completedAssignments: 6,
      nextTest: "2024-03-25",
      teacherComment: "Elton has been absent for several classes. Please ensure regular attendance."
    },
    {
      subject: "Heritage",
      currentGrade: 88,
      previousGrade: 85,
      trend: "up",
      assignments: 6,
      completedAssignments: 6,
      nextTest: "2024-03-22",
      teacherComment: "Excellent understanding of cultural concepts and great participation in discussions."
    },
    {
      subject: "Shona",
      currentGrade: 79,
      previousGrade: 79,
      trend: "stable",
      assignments: 7,
      completedAssignments: 6,
      nextTest: "2024-03-19",
      teacherComment: "Consistent performance. Encourage more reading at home."
    }
  ]);

  const [achievements] = useState<Achievement[]>([
    {
      id: "1",
      title: "Math Star",
      description: "Scored highest in algebra test",
      date: "2024-03-01",
      type: "academic",
      icon: "🌟"
    },
    {
      id: "2",
      title: "Perfect Attendance",
      description: "No absences for 2 weeks",
      date: "2024-02-28",
      type: "behavior",
      icon: "📅"
    },
    {
      id: "3",
      title: "Class Helper",
      description: "Helped classmates with assignments",
      date: "2024-02-25",
      type: "participation",
      icon: "🤝"
    }
  ]);

  const [goals] = useState<Goal[]>([
    {
      id: "1",
      title: "Improve Science Grade",
      description: "Achieve at least 70% in Science by end of term",
      targetDate: "2024-04-30",
      progress: 60,
      status: "in_progress"
    },
    {
      id: "2",
      title: "Complete All Assignments",
      description: "Submit all assignments on time for one month",
      targetDate: "2024-03-31",
      progress: 85,
      status: "in_progress"
    },
    {
      id: "3",
      title: "Reading Challenge",
      description: "Read 5 books this term",
      targetDate: "2024-04-15",
      progress: 100,
      status: "completed"
    }
  ]);

  const periods = [
    { value: "current_term", label: "Current Term" },
    { value: "last_term", label: "Last Term" },
    { value: "year_to_date", label: "Year to Date" }
  ];

  const subjects = ["all", ...subjectProgress.map(s => s.subject)];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down": return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up": return "text-green-600";
      case "down": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 80) return "text-green-600";
    if (grade >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getAchievementColor = (type: string) => {
    switch (type) {
      case "academic": return "bg-blue-100 text-blue-800";
      case "behavior": return "bg-green-100 text-green-800";
      case "participation": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getGoalStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredSubjects = selectedSubject === "all" 
    ? subjectProgress 
    : subjectProgress.filter(s => s.subject === selectedSubject);

  const overallAverage = Math.round(
    subjectProgress.reduce((sum, subject) => sum + subject.currentGrade, 0) / subjectProgress.length
  );

  const handleDownloadReport = () => {
    alert(`Downloading progress report for ${childName}`);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Child Progress"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{childName}'s Progress</h1>
                <p className="text-gray-600">Track your child's academic journey and achievements</p>
              </div>
              <div className="flex gap-2 mt-4 md:mt-0">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                >
                  {periods.map(period => (
                    <option key={period.value} value={period.value}>
                      {period.label}
                    </option>
                  ))}
                </select>
                <Button onClick={handleDownloadReport} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Overall Average</p>
                      <p className={`text-2xl font-bold ${getGradeColor(overallAverage)}`}>
                        {overallAverage}%
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-[#1DB954]" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Assignments</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {subjectProgress.reduce((sum, s) => sum + s.completedAssignments, 0)}/
                        {subjectProgress.reduce((sum, s) => sum + s.assignments, 0)}
                      </p>
                    </div>
                    <BookOpen className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Achievements</p>
                      <p className="text-2xl font-bold text-purple-600">{achievements.length}</p>
                    </div>
                    <Award className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Goals</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {goals.filter(g => g.status === "in_progress").length}
                      </p>
                    </div>
                    <Target className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Subject Progress */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Subject Filter */}
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">Filter by subject:</label>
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
                </div>

                {/* Subject Cards */}
                <div className="space-y-4">
                  {filteredSubjects.map((subject) => (
                    <Card key={subject.subject}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{subject.subject}</CardTitle>
                          <div className="flex items-center gap-2">
                            {getTrendIcon(subject.trend)}
                            <span className={`text-2xl font-bold ${getGradeColor(subject.currentGrade)}`}>
                              {subject.currentGrade}%
                            </span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Previous Grade</p>
                              <p className={`font-medium ${getTrendColor(subject.trend)}`}>
                                {subject.previousGrade}% 
                                {subject.trend !== "stable" && (
                                  <span className="ml-1">
                                    ({subject.trend === "up" ? "+" : ""}{subject.currentGrade - subject.previousGrade})
                                  </span>
                                )}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600">Assignments</p>
                              <p className="font-medium">
                                {subject.completedAssignments}/{subject.assignments} completed
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600">Next Test</p>
                              <p className="font-medium">
                                {new Date(subject.nextTest).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Assignment Progress</p>
                            <Progress 
                              value={(subject.completedAssignments / subject.assignments) * 100} 
                              className="mb-2"
                            />
                            <p className="text-xs text-gray-500">
                              {Math.round((subject.completedAssignments / subject.assignments) * 100)}% completed
                            </p>
                          </div>
                          
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-sm font-medium text-gray-700 mb-1">Teacher's Comment:</p>
                            <p className="text-sm text-gray-600 italic">"{subject.teacherComment}"</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                
                {/* Recent Achievements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Recent Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{achievement.title}</h4>
                          <p className="text-xs text-gray-600 mb-2">{achievement.description}</p>
                          <div className="flex items-center justify-between">
                            <Badge className={getAchievementColor(achievement.type)}>
                              {achievement.type}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {new Date(achievement.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Goals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Learning Goals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {goals.map((goal) => (
                      <div key={goal.id} className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium text-sm">{goal.title}</h4>
                          <Badge className={getGoalStatusColor(goal.status)}>
                            {goal.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600">{goal.description}</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{goal.progress}%</span>
                          </div>
                          <Progress value={goal.progress} />
                        </div>
                        <p className="text-xs text-gray-500">
                          Target: {new Date(goal.targetDate).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Upcoming Tests */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Upcoming Tests
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {subjectProgress
                      .sort((a, b) => new Date(a.nextTest).getTime() - new Date(b.nextTest).getTime())
                      .slice(0, 3)
                      .map((subject) => (
                        <div key={subject.subject} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium text-sm">{subject.subject}</p>
                            <p className="text-xs text-gray-600">
                              {new Date(subject.nextTest).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="outline">
                            {Math.ceil((new Date(subject.nextTest).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                          </Badge>
                        </div>
                      ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChildProgress;
