import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Bell, ArrowRight } from "lucide-react";
import logo from "../assets/logo 1 (1).png";
import heroImage from "../assets/WhatsApp Image 2025-09-24 at 12.03.40_04a1e619.jpg";
import aboutImage from "../assets/Rectangle 118 (1).png";
import footerImage from "../assets/Group 14 (1).png";
import "../animations.css";

const Landing = () => {
  const [animationPhase, setAnimationPhase] = useState(0);

  // Color schemes that cycle every minute
  const colorSchemes = [
    // Phase 0: Blue theme
    {
      title: "text-blue-600",
      cards: [
        { bg: "bg-blue-50", border: "border-blue-200", icon: "text-blue-600", iconBg: "bg-blue-100", title: "text-blue-800" },
        { bg: "bg-blue-100", border: "border-blue-300", icon: "text-blue-700", iconBg: "bg-blue-200", title: "text-blue-900" },
        { bg: "bg-blue-50", border: "border-blue-200", icon: "text-blue-600", iconBg: "bg-blue-100", title: "text-blue-800" }
      ]
    },
    // Phase 1: Green theme
    {
      title: "text-green-600",
      cards: [
        { bg: "bg-green-50", border: "border-green-200", icon: "text-green-600", iconBg: "bg-green-100", title: "text-green-800" },
        { bg: "bg-green-100", border: "border-green-300", icon: "text-green-700", iconBg: "bg-green-200", title: "text-green-900" },
        { bg: "bg-green-50", border: "border-green-200", icon: "text-green-600", iconBg: "bg-green-100", title: "text-green-800" }
      ]
    },
    // Phase 2: Purple theme
    {
      title: "text-purple-600",
      cards: [
        { bg: "bg-purple-50", border: "border-purple-200", icon: "text-purple-600", iconBg: "bg-purple-100", title: "text-purple-800" },
        { bg: "bg-purple-100", border: "border-purple-300", icon: "text-purple-700", iconBg: "bg-purple-200", title: "text-purple-900" },
        { bg: "bg-purple-50", border: "border-purple-200", icon: "text-purple-600", iconBg: "bg-purple-100", title: "text-purple-800" }
      ]
    },
    // Phase 3: Orange theme
    {
      title: "text-orange-600",
      cards: [
        { bg: "bg-orange-50", border: "border-orange-200", icon: "text-orange-600", iconBg: "bg-orange-100", title: "text-orange-800" },
        { bg: "bg-orange-100", border: "border-orange-300", icon: "text-orange-700", iconBg: "bg-orange-200", title: "text-orange-900" },
        { bg: "bg-orange-50", border: "border-orange-200", icon: "text-orange-600", iconBg: "bg-orange-100", title: "text-orange-800" }
      ]
    },
    // Phase 4: Teal theme
    {
      title: "text-teal-600",
      cards: [
        { bg: "bg-teal-50", border: "border-teal-200", icon: "text-teal-600", iconBg: "bg-teal-100", title: "text-teal-800" },
        { bg: "bg-teal-100", border: "border-teal-300", icon: "text-teal-700", iconBg: "bg-teal-200", title: "text-teal-900" },
        { bg: "bg-teal-50", border: "border-teal-200", icon: "text-teal-600", iconBg: "bg-teal-100", title: "text-teal-800" }
      ]
    },
    // Phase 5: Pink theme
    {
      title: "text-pink-600",
      cards: [
        { bg: "bg-pink-50", border: "border-pink-200", icon: "text-pink-600", iconBg: "bg-pink-100", title: "text-pink-800" },
        { bg: "bg-pink-100", border: "border-pink-300", icon: "text-pink-700", iconBg: "bg-pink-200", title: "text-pink-900" },
        { bg: "bg-pink-50", border: "border-pink-200", icon: "text-pink-600", iconBg: "bg-pink-100", title: "text-pink-800" }
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % colorSchemes.length);
    }, 60000); // Change every 60 seconds (1 minute)

    return () => clearInterval(interval);
  }, []);

  const currentColors = colorSchemes[animationPhase];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm fixed w-full z-20 transition-all duration-300">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <img src={logo} alt="TriConnect Logo" className="h-20 w-auto max-w-[140px] object-contain transition-all duration-300 relative z-30" />
          </div>
          <nav className="hidden md:flex space-x-10 text-gray-600 items-center">
            <a href="#features" className="nav-link relative text-lg font-medium text-gray-600 hover:text-[#1DB954] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Features
              <span className="nav-underline absolute bottom-0 left-0 w-0 h-0.5 bg-[#1DB954] transition-all duration-300 hover:w-full"></span>
            </a>
            <a href="#about" className="nav-link relative text-lg font-medium text-gray-600 hover:text-[#1DB954] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              About
              <span className="nav-underline absolute bottom-0 left-0 w-0 h-0.5 bg-[#1DB954] transition-all duration-300 hover:w-full"></span>
            </a>
            <a href="#contact" className="nav-link relative text-lg font-medium text-gray-600 hover:text-[#1DB954] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Contact Support
              <span className="nav-underline absolute bottom-0 left-0 w-0 h-0.5 bg-[#1DB954] transition-all duration-300 hover:w-full"></span>
            </a>
          </nav>
          <div className="flex gap-4 items-center">
            <Link to="/login">
              <Button variant="outline" className="px-6 text-base">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="px-6 bg-primary text-white hover:bg-primary/90 text-base">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-100 pt-20">
        {/* Slightly enlarged frame */}
        <div className="h-[700px] relative flex items-center justify-start">
          {/* Background image: covers entire section without cropping people */}
          <img
            src={heroImage}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-contain"
            style={{
              zIndex: 0,
              objectPosition: "center center",
              backgroundColor: "#f8f9fa",
            }}
          />
          {/* Left side white gradient for text readability */}
          <div 
            className="absolute inset-0 z-10"
            style={{
              background: `linear-gradient(
                to right,
                rgba(255, 255, 255, 0.95) 0%,
                rgba(255, 255, 255, 0.85) 25%,
                rgba(255, 255, 255, 0.6) 45%,
                rgba(255, 255, 255, 0.2) 60%,
                rgba(255, 255, 255, 0.1) 70%,
                transparent 100%
              )`
            }}
          ></div>
          {/* Right side subtle dim effect for visual balance */}
          <div 
            className="absolute inset-0 z-10"
            style={{
              background: `linear-gradient(
                to left,
                rgba(0, 0, 0, 0.3) 0%,
                rgba(0, 0, 0, 0.15) 30%,
                transparent 50%
              )`
            }}
          ></div>
          {/* Left-aligned content in the left half of the image */}
          <div className="container mx-auto px-8 relative z-20 flex items-center h-full">
            <div className="w-1/2 text-left pr-8">
              {/* Left-aligned heading with breathing room */}
              <div className="mb-8">
                <h1
                  className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-6"
                  style={{
                    position: "relative",
                    zIndex: 10,
                  }}
                >
                  Welcome to <br /> TriConnect
                </h1>
              </div>
              {/* Supporting text with left alignment and spacing */}
              <div 
                className="text-left mb-10" 
                style={{ 
                  position: "relative", 
                  zIndex: 10,
                }}
              >
                <p className="text-xl md:text-2xl mb-6 text-gray-800 font-medium leading-relaxed">
                  Your all-in-one hub for learning, support, and connection.
                </p>
                <p className="text-lg md:text-xl mb-10 text-gray-700 leading-relaxed">
                  Whether you're here to learn, guide, or teach, we've built this space for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <Link to="/dashboard">
                    <Button className="bg-[#1DB954] hover:bg-[#169944] text-white px-8 py-3 text-lg font-semibold shadow">
                      Get Started
                    </Button>
                  </Link>
                  <a href="#features">
                    <Button
                      variant="outline"
                      className="border-[#1A1AFF] text-[#1A1AFF] bg-white/90 hover:bg-[#1A1AFF] hover:text-white px-8 py-3 text-lg font-semibold shadow"
                      style={{ borderColor: "#1A1AFF" }}
                    >
                      Explore Features
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About TriConnect Section */}
      <section id="about" className="py-20 bg-white scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left side - About heading with Mission and Vision Text */}
            <div className="space-y-8">
              {/* About TriConnect Heading */}
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">About TriConnect</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Empowering learners, educators, and mentors through innovative technology and collaborative learning experiences.
                </p>
              </div>

              {/* Mission Section */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To bridge the communication gap between home and the classroom, empowering learners, educators, and guardians with a collaborative digital platform.
                </p>
              </div>

              {/* Vision Section */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  A connected education ecosystem where progress, feedback, and engagement flow seamlessly between students, teachers, and parents.
                </p>
              </div>
            </div>

            {/* Right side - Image moved up */}
            <div className="flex justify-center items-start mt-8">
              <img 
                src={aboutImage} 
                alt="Family Learning Together - TriConnect Community" 
                className="w-full max-w-md h-auto object-cover rounded-lg shadow-lg border-4 border-blue-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-6">
          <h2 className={`text-4xl font-bold text-center mb-16 transition-all duration-1000 ${currentColors.title}`}>
            Core Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Assignments */}
            <div className={`feature-card rounded-lg p-6 text-center hover:shadow-xl transition-all duration-1000 transform hover:scale-105 ${currentColors.cards[0].bg} ${currentColors.cards[0].border} border-2`}>
              <div className="mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-1000 ${currentColors.cards[0].iconBg}`}>
                  <BookOpen className={`h-8 w-8 transition-all duration-1000 ${currentColors.cards[0].icon}`} />
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-all duration-1000 ${currentColors.cards[0].title}`}>Assignments</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Access and submit your work in one place
              </p>
            </div>

            {/* Collaboration */}
            <div className={`feature-card rounded-lg p-6 text-center hover:shadow-xl transition-all duration-1000 transform hover:scale-105 ${currentColors.cards[1].bg} ${currentColors.cards[1].border} border-2`}>
              <div className="mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-1000 ${currentColors.cards[1].iconBg}`}>
                  <Users className={`h-8 w-8 transition-all duration-1000 ${currentColors.cards[1].icon}`} />
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-all duration-1000 ${currentColors.cards[1].title}`}>Collaboration</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Communicate and work together easily
              </p>
            </div>

            {/* Notifications */}
            <div className={`feature-card rounded-lg p-6 text-center hover:shadow-xl transition-all duration-1000 transform hover:scale-105 ${currentColors.cards[2].bg} ${currentColors.cards[2].border} border-2`}>
              <div className="mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-1000 ${currentColors.cards[2].iconBg}`}>
                  <Bell className={`h-8 w-8 transition-all duration-1000 ${currentColors.cards[2].icon}`} />
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-all duration-1000 ${currentColors.cards[2].title}`}>Notifications</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Stay updated with important alerts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why TriConnect & How it works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Why TriConnect */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Why TriConnect?</h2>
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed">
                  TriConnect bridges the gap between home and school, creating a seamless communication platform that keeps everyone connected and informed.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our platform empowers students, teachers, and parents to collaborate effectively, ensuring that learning continues beyond the classroom.
                </p>
              </div>
            </div>

            {/* How it works */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">How it works</h2>
              
              {/* Step Flow */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  {/* Step 1 */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mb-2">
                      1
                    </div>
                    <span className="text-sm text-gray-600 text-center">Sign Up</span>
                  </div>
                  
                  {/* Arrow */}
                  <div className="text-teal-500">→</div>
                  
                  {/* Step 2 */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mb-2">
                      2
                    </div>
                    <span className="text-sm text-gray-600 text-center">Know<br/>About us</span>
                  </div>
                  
                  {/* Arrow */}
                  <div className="text-teal-500">→</div>
                  
                  {/* Step 3 */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mb-2">
                      3
                    </div>
                    <span className="text-sm text-gray-600 text-center">Connect<br/>and learn</span>
                  </div>
                  
                  {/* Arrow */}
                  <div className="text-teal-500">→</div>
                  
                  {/* Step 4 */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mb-2">
                      4
                    </div>
                    <span className="text-sm text-gray-600 text-center">Track<br/>Progress</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link to="/signup">
                  <Button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded">
                    Join Now
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-2 rounded">
                    Access Platform
                  </Button>
                </Link>
                <a href="#contact">
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-2 rounded">
                    Contact Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-8">Get in Touch</h2>
            <p className="text-lg text-gray-600 mb-12">
              Have questions about TriConnect? We're here to help you get started.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#1DB954] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">Harare, Zimbabwe</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#1DB954] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Email</h3>
                <p className="text-gray-600">ekagonah@gmail.com</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#1DB954] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Phone</h3>
                <p className="text-gray-600">+263 785 584 172</p>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <Link to="/signup">
                <Button className="bg-[#1DB954] hover:bg-[#169944] text-white px-8 py-3">
                  Get Started Today
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="border-[#1DB954] text-[#1DB954] hover:bg-[#1DB954] hover:text-white px-8 py-3">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        {/* Green top section */}
        <div className="bg-[#1DB954] h-12 w-full"></div>
        
        {/* Main footer content */}
        <div className="bg-white py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-800">
              
              {/* About Us Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black mb-4">About Us</h3>
                <ul className="space-y-3">
                  <li><a href="#about" className="text-gray-700 hover:text-[#1DB954] transition-colors">Who We Are</a></li>
                  <li><a href="#about" className="text-gray-700 hover:text-[#1DB954] transition-colors">Mission & Vision</a></li>
                  <li><a href="#contact" className="text-gray-700 hover:text-[#1DB954] transition-colors">Our Team</a></li>
                </ul>
              </div>

              {/* Explore Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black mb-4">Explore</h3>
                <ul className="space-y-3">
                  <li><a href="#features" className="text-gray-700 hover:text-[#1DB954] transition-colors">Features Overview</a></li>
                  <li><Link to="/dashboard" className="text-gray-700 hover:text-[#1DB954] transition-colors">Institution Directory</Link></li>
                  <li><Link to="/student" className="text-gray-700 hover:text-[#1DB954] transition-colors">Learning Modules</Link></li>
                  <li><Link to="/student" className="text-gray-700 hover:text-[#1DB954] transition-colors">Student Dashboard</Link></li>
                </ul>
              </div>

              {/* Support Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black mb-4">Support</h3>
                <ul className="space-y-3">
                  <li><a href="#contact" className="text-gray-700 hover:text-[#1DB954] transition-colors">Help Center</a></li>
                  <li><a href="#contact" className="text-gray-700 hover:text-[#1DB954] transition-colors">FAQs</a></li>
                  <li><a href="#contact" className="text-gray-700 hover:text-[#1DB954] transition-colors">Contact Support</a></li>
                  <li><a href="#contact" className="text-gray-700 hover:text-[#1DB954] transition-colors">Feedback Form</a></li>
                </ul>
              </div>

              {/* Connect With Us Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black mb-4">Connect With Us</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">Harare, Zimbabwe</p>
                  <p className="text-gray-700">ekagonah@gmail.com</p>
                  <p className="text-gray-700">+263 785 584 172</p>
                  
                  {/* Social Media Icons */}
                  <div className="flex space-x-3 mt-4">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-[#1877F2] transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-[#E4405F] transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                      </svg>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-[#0077B5] transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section with logo and copyright */}
        <div className="border-t border-gray-200 bg-white py-8">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-10 h-10 bg-[#1DB954] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="text-2xl font-bold text-[#1DB954]">TriConnect</span>
              </div>
              <div className="text-center md:text-right">
                <p className="text-[#1DB954] font-medium mb-1">Built for learners. Powered by purpose.</p>
                <p className="text-gray-600 text-sm">2025 TriConnect. All rights reserved</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;


