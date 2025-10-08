import { Link, useLocation } from "react-router-dom";
import { Music, Camera, Heart } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { to: "/sound", label: "Sound", icon: Music },
    { to: "/sight", label: "Sight", icon: Camera },
    { to: "/feel", label: "Feel", icon: Heart },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-card/80 backdrop-blur-lg border border-border rounded-full px-6 py-3">
      <div className="flex items-center gap-8">
        <Link 
          to="/" 
          className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          ThroughMo'sEye
        </Link>
        <div className="flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 text-sm font-medium transition-all ${
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
