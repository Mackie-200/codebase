import { BookOpen, Users, Home } from "lucide-react";

interface TriConnectLogoProps {
  className?: string;
  showText?: boolean;
}

export function TriConnectLogo({ className = "", showText = true }: TriConnectLogoProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="relative">
        <div className="w-8 h-8 bg-triconnect-green rounded-lg flex items-center justify-center">
          <div className="grid grid-cols-3 gap-0.5">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-triconnect-blue rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-triconnect-blue rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-triconnect-blue rounded-full"></div>
          </div>
        </div>
      </div>
      {showText && (
        <div>
          <h1 className="text-xl font-bold text-primary">TriConnect</h1>
          <p className="text-xs text-muted-foreground -mt-1">The Bridge Between Home and Classroom</p>
        </div>
      )}
    </div>
  );
}