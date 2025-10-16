import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Upload, 
  Video, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  FileVideo,
  Settings,
  BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function DashboardPage() {
  // Mock data - in real app this would come from API
  const recentUploads = [
    {
      id: "1",
      title: "CNC Setup Process",
      status: "processing",
      progress: 75,
      duration: "0:28",
      uploadedAt: "2 minutes ago"
    },
    {
      id: "2", 
      title: "Safety Check Protocol",
      status: "complete",
      progress: 100,
      duration: "0:22",
      uploadedAt: "1 hour ago"
    },
    {
      id: "3",
      title: "Quality Inspection Steps",
      status: "error",
      progress: 45,
      duration: "0:31",
      uploadedAt: "3 hours ago"
    }
  ];

  const assignedCourses = [
    {
      id: "1",
      title: "Machine Operation Basics",
      progress: 60,
      totalReels: 8,
      completedReels: 5,
      dueDate: "Dec 15, 2024"
    },
    {
      id: "2",
      title: "Safety Protocols",
      progress: 100,
      totalReels: 6,
      completedReels: 6,
      dueDate: "Completed"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="h-4 w-4 text-accent animate-pulse" />;
      case 'complete':
        return <CheckCircle className="h-4 w-4 text-secondary" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Video className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-accent/20 text-accent';
      case 'complete':
        return 'bg-secondary/20 text-secondary';
      case 'error':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Welcome back! Here's what's happening with your training content.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Link to="/upload">
                <Button className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Reel
                </Button>
              </Link>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Reels Uploaded</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Video className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    +3 this week
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Courses Assigned</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <Play className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    2 in progress
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Certificates</p>
                      <p className="text-2xl font-bold">5</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    +1 this month
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Uploads */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <FileVideo className="h-5 w-5" />
                      <span>Recent Uploads</span>
                    </CardTitle>
                    <CardDescription>
                      Your latest training reels and their processing status
                    </CardDescription>
                  </div>
                  <Link to="/manage-content">
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUploads.map((upload) => (
                    <div key={upload.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(upload.status)}
                        <div>
                          <p className="font-medium">{upload.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {upload.duration} • {upload.uploadedAt}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={cn("text-xs", getStatusColor(upload.status))}>
                          {upload.status}
                        </Badge>
                        {upload.status === 'processing' && (
                          <div className="w-20">
                            <Progress value={upload.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Assigned Courses */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Play className="h-5 w-5" />
                      <span>Assigned Courses</span>
                    </CardTitle>
                    <CardDescription>
                      Continue your learning journey
                    </CardDescription>
                  </div>
                  <Link to="/search">
                    <Button variant="outline" size="sm">
                      Browse All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignedCourses.map((course) => (
                    <div key={course.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{course.title}</h4>
                        <Badge variant={course.progress === 100 ? "secondary" : "outline"}>
                          {course.progress === 100 ? "Completed" : `${course.progress}%`}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{course.completedReels} of {course.totalReels} reels completed</span>
                          <span>Due: {course.dueDate}</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      {course.progress < 100 && (
                        <Button size="sm" className="mt-3">
                          Continue Course
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/upload" className="block">
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Upload New Reel
                  </Button>
                </Link>
                <Link to="/course-builder" className="block">
                  <Button className="w-full justify-start" variant="outline">
                    <Play className="h-4 w-4 mr-2" />
                    Create Course
                  </Button>
                </Link>
                <Link to="/search" className="block">
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Browse Content
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recommended Reels */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommended for You</CardTitle>
                <CardDescription>
                  Based on your recent activity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <p className="text-sm font-medium">CNC Programming Basics</p>
                  <p className="text-xs text-muted-foreground">2:15 • 5 reels</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Quality Control Standards</p>
                  <p className="text-xs text-muted-foreground">1:45 • 3 reels</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Safety Equipment Usage</p>
                  <p className="text-xs text-muted-foreground">1:30 • 4 reels</p>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  View All Recommendations
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
