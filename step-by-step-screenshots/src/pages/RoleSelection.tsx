import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Heart } from "lucide-react";
import logo from "../assets/logo 1 (1).png";

const RoleSelection = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <img src={logo} alt="TriConnect Logo" className="mx-auto h-20 w-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to TriConnect
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose your role to access your personalized dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Student Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#1DB954]">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <BookOpen className="h-16 w-16 text-[#1DB954] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Student</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Access your assignments, track progress, communicate with teachers, and manage your learning journey.
              </p>
              <Link to="/student">
                <Button className="w-full bg-[#1DB954] hover:bg-[#169944] text-white py-3 text-lg">
                  Enter Student Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Teacher Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#1DB954]">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <Users className="h-16 w-16 text-[#1DB954] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Teacher</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Manage your classes, create assignments, track student progress, and communicate with students and parents.
              </p>
              <Link to="/teacher">
                <Button className="w-full bg-[#1DB954] hover:bg-[#169944] text-white py-3 text-lg">
                  Enter Teacher Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Parent Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#1DB954]">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <Heart className="h-16 w-16 text-[#1DB954] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Parent</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Monitor your child's progress, communicate with teachers, and stay involved in their educational journey.
              </p>
              <Link to="/parent">
                <Button className="w-full bg-[#1DB954] hover:bg-[#169944] text-white py-3 text-lg">
                  Enter Parent Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need help choosing? Learn more about each role or contact support.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/">
              <Button variant="outline" className="border-[#1DB954] text-[#1DB954] hover:bg-[#1DB954] hover:text-white">
                Back to Home
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100">
                Already have an account? Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
