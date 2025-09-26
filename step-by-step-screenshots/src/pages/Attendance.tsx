import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertTriangle,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface AttendanceProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface AttendanceRecord {
  date: string;
  status: "present" | "absent" | "late" | "excused";
  timeIn?: string;
  timeOut?: string;
  reason?: string;
  subject?: string;
}

interface AttendanceSummary {
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excusedDays: number;
  attendanceRate: number;
}

const Attendance = ({ userType, userName, userRole }: AttendanceProps) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [selectedView, setSelectedView] = useState("monthly");
  
  const childName = "Elton"; // This would typically come from props or context

  // Sample attendance data
  const [attendanceRecords] = useState<AttendanceRecord[]>([
    { date: "2024-03-01", status: "present", timeIn: "07:45", timeOut: "15:30" },
    { date: "2024-03-02", status: "late", timeIn: "08:15", timeOut: "15:30", reason: "Traffic jam" },
    { date: "2024-03-03", status: "absent", reason: "Sick - fever" },
    { date: "2024-03-04", status: "present", timeIn: "07:50", timeOut: "15:30" },
    { date: "2024-03-05", status: "present", timeIn: "07:40", timeOut: "15:30" },
    { date: "2024-03-08", status: "present", timeIn: "07:45", timeOut: "15:30" },
    { date: "2024-03-09", status: "excused", reason: "Medical appointment" },
    { date: "2024-03-10", status: "present", timeIn: "07:55", timeOut: "15:30" },
    { date: "2024-03-11", status: "late", timeIn: "08:10", timeOut: "15:30", reason: "Overslept" },
    { date: "2024-03-12", status: "present", timeIn: "07:45", timeOut: "15:30" },
    { date: "2024-03-15", status: "absent", reason: "Family emergency" },
    { date: "2024-03-16", status: "present", timeIn: "07:50", timeOut: "15:30" },
    { date: "2024-03-17", status: "present", timeIn: "07:45", timeOut: "15:30" },
    { date: "2024-03-18", status: "present", timeIn: "07:40", timeOut: "15:30" },
    { date: "2024-03-19", status: "late", timeIn: "08:05", timeOut: "15:30", reason: "Bus delay" },
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present": return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "absent": return <XCircle className="w-4 h-4 text-red-500" />;
      case "late": return <Clock className="w-4 h-4 text-yellow-500" />;
      case "excused": return <AlertTriangle className="w-4 h-4 text-blue-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present": return "bg-green-100 text-green-800";
      case "absent": return "bg-red-100 text-red-800";
      case "late": return "bg-yellow-100 text-yellow-800";
      case "excused": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const calculateSummary = (): AttendanceSummary => {
    const currentMonth = selectedMonth.getMonth();
    const currentYear = selectedMonth.getFullYear();
    
    const monthRecords = attendanceRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
    });

    const totalDays = monthRecords.length;
    const presentDays = monthRecords.filter(r => r.status === "present").length;
    const absentDays = monthRecords.filter(r => r.status === "absent").length;
    const lateDays = monthRecords.filter(r => r.status === "late").length;
    const excusedDays = monthRecords.filter(r => r.status === "excused").length;
    
    const attendanceRate = totalDays > 0 ? Math.round(((presentDays + lateDays + excusedDays) / totalDays) * 100) : 0;

    return {
      totalDays,
      presentDays,
      absentDays,
      lateDays,
      excusedDays,
      attendanceRate
    };
  };

  const summary = calculateSummary();

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(selectedMonth);
    const firstDay = getFirstDayOfMonth(selectedMonth);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const record = attendanceRecords.find(r => r.date === dateStr);
      const isWeekend = new Date(dateStr).getDay() === 0 || new Date(dateStr).getDay() === 6;

      days.push(
        <div
          key={day}
          className={`h-12 border border-gray-200 flex items-center justify-center relative ${
            isWeekend ? 'bg-gray-50' : 'bg-white'
          }`}
        >
          <span className="text-sm font-medium">{day}</span>
          {record && (
            <div className="absolute bottom-1 right-1">
              {getStatusIcon(record.status)}
            </div>
          )}
          {!record && !isWeekend && (
            <div className="absolute bottom-1 right-1">
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  const getFilteredRecords = () => {
    const currentMonth = selectedMonth.getMonth();
    const currentYear = selectedMonth.getFullYear();
    
    return attendanceRecords
      .filter(record => {
        const recordDate = new Date(record.date);
        return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const handleDownloadReport = () => {
    alert(`Downloading attendance report for ${childName}`);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Attendance"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{childName}'s Attendance</h1>
                <p className="text-gray-600">Track daily attendance and punctuality</p>
              </div>
              <div className="flex gap-2 mt-4 md:mt-0">
                <Button onClick={handleDownloadReport} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-[#1DB954] mb-1">
                    {summary.attendanceRate}%
                  </div>
                  <p className="text-sm text-gray-600">Attendance Rate</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {summary.presentDays}
                  </div>
                  <p className="text-sm text-gray-600">Present Days</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-red-600 mb-1">
                    {summary.absentDays}
                  </div>
                  <p className="text-sm text-gray-600">Absent Days</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600 mb-1">
                    {summary.lateDays}
                  </div>
                  <p className="text-sm text-gray-600">Late Days</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {summary.excusedDays}
                  </div>
                  <p className="text-sm text-gray-600">Excused Days</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Calendar View */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>
                        {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigateMonth("prev")}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigateMonth("next")}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-1 mb-4">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="h-8 flex items-center justify-center font-medium text-sm text-gray-600">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {renderCalendar()}
                    </div>
                    
                    {/* Legend */}
                    <div className="mt-6 flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Present</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span>Absent</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-yellow-500" />
                        <span>Late</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-blue-500" />
                        <span>Excused</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Attendance Details */}
              <div className="space-y-6">
                
                {/* Recent Records */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Records</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                    {getFilteredRecords().slice(0, 10).map((record) => (
                      <div key={record.date} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 mt-0.5">
                          {getStatusIcon(record.status)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-sm">
                              {new Date(record.date).toLocaleDateString('en-US', { 
                                weekday: 'short', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                            <Badge className={getStatusColor(record.status)}>
                              {record.status}
                            </Badge>
                          </div>
                          {record.timeIn && (
                            <p className="text-xs text-gray-600">
                              In: {record.timeIn} {record.timeOut && `• Out: ${record.timeOut}`}
                            </p>
                          )}
                          {record.reason && (
                            <p className="text-xs text-gray-600 italic mt-1">
                              {record.reason}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Attendance Patterns */}
                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Patterns</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>On Time</span>
                        <span>{summary.presentDays} days</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${(summary.presentDays / summary.totalDays) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Late Arrivals</span>
                        <span>{summary.lateDays} days</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-500 h-2 rounded-full" 
                          style={{ width: `${(summary.lateDays / summary.totalDays) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Absences</span>
                        <span>{summary.absentDays} days</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-500 h-2 rounded-full" 
                          style={{ width: `${(summary.absentDays / summary.totalDays) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Attendance Goals */}
                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Goals</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#1DB954] mb-2">95%</div>
                      <p className="text-sm text-gray-600 mb-4">Target Attendance Rate</p>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${summary.attendanceRate >= 95 ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${Math.min(summary.attendanceRate, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Current: {summary.attendanceRate}%
                      </p>
                    </div>
                    
                    {summary.attendanceRate < 95 && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <p className="text-sm text-yellow-800">
                          <strong>Tip:</strong> Maintain regular attendance to reach the 95% target. 
                          {summary.absentDays > 0 && ` Reduce absences by ${Math.ceil((95 - summary.attendanceRate) / 100 * summary.totalDays)} days.`}
                        </p>
                      </div>
                    )}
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

export default Attendance;
