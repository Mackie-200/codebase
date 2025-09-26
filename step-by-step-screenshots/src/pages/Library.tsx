import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  FileText, 
  Video, 
  Download, 
  Search, 
  Filter,
  Eye,
  Star,
  Clock,
  User
} from "lucide-react";

interface LibraryProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface LibraryItem {
  id: string;
  title: string;
  type: "ebook" | "document" | "video" | "notes";
  subject: string;
  description: string;
  author: string;
  uploadDate: string;
  size: string;
  downloads: number;
  rating: number;
  thumbnail?: string;
}

const Library = ({ userType, userName, userRole }: LibraryProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const [libraryItems] = useState<LibraryItem[]>([
    {
      id: "1",
      title: "Mathematics Grade 7 Textbook",
      type: "ebook",
      subject: "Mathematics",
      description: "Complete mathematics textbook covering all Grade 7 topics including algebra, geometry, and statistics.",
      author: "Ministry of Education",
      uploadDate: "2024-01-15",
      size: "15.2 MB",
      downloads: 1250,
      rating: 4.8
    },
    {
      id: "2",
      title: "English Grammar Notes",
      type: "notes",
      subject: "English",
      description: "Comprehensive grammar notes with examples and exercises for Grade 7 students.",
      author: "Mrs. Chikwanha",
      uploadDate: "2024-02-10",
      size: "3.4 MB",
      downloads: 890,
      rating: 4.6
    },
    {
      id: "3",
      title: "Science Experiment Videos",
      type: "video",
      subject: "Science",
      description: "Collection of science experiment demonstrations for better understanding of concepts.",
      author: "Mr. Pfumo",
      uploadDate: "2024-02-20",
      size: "125.8 MB",
      downloads: 567,
      rating: 4.9
    },
    {
      id: "4",
      title: "Heritage Studies Module 1",
      type: "document",
      subject: "Heritage",
      description: "Introduction to Zimbabwean heritage and cultural studies for Grade 7.",
      author: "Dr. Mukamuri",
      uploadDate: "2024-01-30",
      size: "8.7 MB",
      downloads: 432,
      rating: 4.5
    },
    {
      id: "5",
      title: "Shona Language Workbook",
      type: "ebook",
      subject: "Shona",
      description: "Interactive workbook for learning Shona language with exercises and audio pronunciations.",
      author: "Prof. Mutasa",
      uploadDate: "2024-02-05",
      size: "22.1 MB",
      downloads: 678,
      rating: 4.7
    },
    {
      id: "6",
      title: "Social Science Notes",
      type: "notes",
      subject: "Social Science",
      description: "Detailed notes covering geography, history, and civics for Grade 7 students.",
      author: "Ms. Ndoro",
      uploadDate: "2024-02-15",
      size: "5.9 MB",
      downloads: 543,
      rating: 4.4
    }
  ]);

  const categories = [
    { value: "all", label: "All Resources", icon: BookOpen },
    { value: "ebook", label: "eBooks", icon: BookOpen },
    { value: "document", label: "Documents", icon: FileText },
    { value: "video", label: "Videos", icon: Video },
    { value: "notes", label: "Notes", icon: FileText }
  ];

  const subjects = [
    "all", "Mathematics", "English", "Science", "Heritage", "Shona", "Social Science"
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ebook": return <BookOpen className="w-5 h-5" />;
      case "document": return <FileText className="w-5 h-5" />;
      case "video": return <Video className="w-5 h-5" />;
      case "notes": return <FileText className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "ebook": return "bg-blue-100 text-blue-800";
      case "document": return "bg-green-100 text-green-800";
      case "video": return "bg-purple-100 text-purple-800";
      case "notes": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredItems = libraryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.type === selectedCategory;
    const matchesSubject = selectedSubject === "all" || item.subject === selectedSubject;
    
    return matchesSearch && matchesCategory && matchesSubject;
  });

  const handleDownload = (item: LibraryItem) => {
    // Here you would typically handle the download
    alert(`Downloading: ${item.title}`);
  };

  const handleView = (item: LibraryItem) => {
    // Here you would typically open the item for viewing
    alert(`Opening: ${item.title}`);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Library"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search library resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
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
              </div>
              
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map(category => {
                  const Icon = category.icon;
                  return (
                    <Button
                      key={category.value}
                      variant={selectedCategory === category.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.value)}
                      className={selectedCategory === category.value ? "bg-[#1DB954] hover:bg-[#169944]" : ""}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {category.label}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Results Summary */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredItems.length} of {libraryItems.length} resources
              </p>
            </div>

            {/* Library Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(item.type)}
                        <Badge className={getTypeColor(item.type)}>
                          {item.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {item.rating}
                      </div>
                    </div>
                    <CardTitle className="text-lg leading-tight">
                      {item.title}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {item.author}
                      </span>
                      <Badge variant="outline">{item.subject}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(item.uploadDate).toLocaleDateString()}
                      </span>
                      <span>{item.size}</span>
                      <span>{item.downloads} downloads</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleView(item)}
                        className="flex-1"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleDownload(item)}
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

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No resources found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Library;
