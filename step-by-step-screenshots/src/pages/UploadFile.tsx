import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  File, 
  X, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Trash2,
  Eye
} from "lucide-react";

interface UploadFileProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadProgress: number;
  status: "uploading" | "completed" | "error";
  category: string;
  description: string;
}

const UploadFile = ({ userType, userName, userRole }: UploadFileProps) => {
  const [selectedCategory, setSelectedCategory] = useState("assignment");
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [maxGrade, setMaxGrade] = useState("");
  const [dragActive, setDragActive] = useState(false);
  
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const categories = [
    { value: "assignment", label: "Assignment" },
    { value: "test", label: "Test/Quiz" },
    { value: "material", label: "Learning Material" },
    { value: "resource", label: "Resource Document" },
    { value: "video", label: "Video Content" },
    { value: "other", label: "Other" }
  ];

  const subjects = [
    "Mathematics", "English", "Science", "Heritage", "Shona", "Social Science"
  ];

  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <Image className="w-5 h-5" />;
    if (type.includes('video')) return <Video className="w-5 h-5" />;
    if (type.includes('audio')) return <Music className="w-5 h-5" />;
    if (type.includes('pdf') || type.includes('document')) return <FileText className="w-5 h-5" />;
    if (type.includes('zip') || type.includes('rar')) return <Archive className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const newFile: UploadedFile = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
        status: "uploading",
        category: selectedCategory,
        description: description
      };

      setUploadedFiles(prev => [...prev, newFile]);

      // Simulate upload progress
      simulateUpload(newFile.id);
    });
  };

  const simulateUpload = (fileId: string) => {
    const interval = setInterval(() => {
      setUploadedFiles(prev => 
        prev.map(file => {
          if (file.id === fileId) {
            const newProgress = Math.min(file.uploadProgress + Math.random() * 30, 100);
            const newStatus = newProgress === 100 ? "completed" : "uploading";
            return { ...file, uploadProgress: newProgress, status: newStatus };
          }
          return file;
        })
      );
    }, 500);

    setTimeout(() => {
      clearInterval(interval);
      setUploadedFiles(prev => 
        prev.map(file => 
          file.id === fileId ? { ...file, uploadProgress: 100, status: "completed" } : file
        )
      );
    }, 3000);
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Please enter a title");
      return;
    }
    
    if (uploadedFiles.length === 0) {
      alert("Please upload at least one file");
      return;
    }

    const incompleteUploads = uploadedFiles.filter(file => file.status === "uploading");
    if (incompleteUploads.length > 0) {
      alert("Please wait for all files to finish uploading");
      return;
    }

    // Here you would typically submit to backend
    alert(`Successfully created ${selectedCategory}: ${title}`);
    
    // Reset form
    setTitle("");
    setDescription("");
    setDueDate("");
    setMaxGrade("");
    setUploadedFiles([]);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Upload Files"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload Files</h1>
              <p className="text-gray-600">Create assignments, upload materials, and share resources with students</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Upload Form */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <select
                          id="category"
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                        >
                          {categories.map(category => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <select
                          id="subject"
                          value={selectedSubject}
                          onChange={(e) => setSelectedSubject(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                        >
                          {subjects.map(subject => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter title..."
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter description..."
                        rows={3}
                      />
                    </div>
                    
                    {(selectedCategory === "assignment" || selectedCategory === "test") && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="dueDate">Due Date</Label>
                          <Input
                            id="dueDate"
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="maxGrade">Maximum Grade</Label>
                          <Input
                            id="maxGrade"
                            type="number"
                            value={maxGrade}
                            onChange={(e) => setMaxGrade(e.target.value)}
                            placeholder="100"
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* File Upload */}
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Files</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                        dragActive 
                          ? 'border-[#1DB954] bg-green-50' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Drop files here or click to browse
                      </h3>
                      <p className="text-gray-500 mb-4">
                        Support for PDF, DOC, PPT, images, videos and more
                      </p>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileInput}
                        className="hidden"
                        id="file-upload"
                      />
                      <Button asChild>
                        <label htmlFor="file-upload" className="cursor-pointer">
                          Choose Files
                        </label>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Uploaded Files */}
                {uploadedFiles.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Uploaded Files ({uploadedFiles.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {uploadedFiles.map((file) => (
                          <div key={file.id} className="flex items-center gap-3 p-3 border rounded-lg">
                            <div className="flex-shrink-0">
                              {getFileIcon(file.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 truncate">{file.name}</p>
                              <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                              {file.status === "uploading" && (
                                <Progress value={file.uploadProgress} className="mt-2" />
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              {file.status === "completed" && (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              )}
                              {file.status === "error" && (
                                <AlertCircle className="w-5 h-5 text-red-500" />
                              )}
                              {file.status === "uploading" && (
                                <div className="text-sm text-gray-500">
                                  {Math.round(file.uploadProgress)}%
                                </div>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeFile(file.id)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                
                {/* Upload Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Category:</span>
                      <Badge variant="outline">
                        {categories.find(c => c.value === selectedCategory)?.label}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Subject:</span>
                      <span className="font-medium">{selectedSubject}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Files:</span>
                      <span className="font-medium">{uploadedFiles.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Size:</span>
                      <span className="font-medium">
                        {formatFileSize(uploadedFiles.reduce((sum, file) => sum + file.size, 0))}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      onClick={handleSubmit}
                      className="w-full bg-[#1DB954] hover:bg-[#169944]"
                      disabled={!title.trim() || uploadedFiles.length === 0}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Publish {categories.find(c => c.value === selectedCategory)?.label}
                    </Button>
                    <Button variant="outline" className="w-full">
                      Save as Draft
                    </Button>
                    <Button variant="ghost" className="w-full">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                  </CardContent>
                </Card>

                {/* Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle>Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-600 space-y-2">
                    <p>• Use clear, descriptive titles</p>
                    <p>• Include detailed instructions</p>
                    <p>• Set appropriate due dates</p>
                    <p>• Check file sizes before uploading</p>
                    <p>• Preview before publishing</p>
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

export default UploadFile;
