import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { Recycle, Factory, Package, BarChart3, Gamepad2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import marsPlanet from "@/assets/mars-planet.png";

const modules = [
  { icon: Recycle, title: "Waste Processing", path: "/process", color: "text-primary" },
  { icon: Factory, title: "Recycling Station", path: "/process", color: "text-secondary" },
  { icon: Package, title: "Inventory Bay", path: "/library", color: "text-primary" },
  { icon: BarChart3, title: "Analytics", path: "/dashboard", color: "text-secondary" },
  { icon: Gamepad2, title: "Recycling Game", path: "/game", color: "text-primary" },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-[#0a0a14] relative overflow-hidden">
      <Navigation />
      
      {/* Background stars effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-white rounded-full animate-pulse-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        {/* Mars Center */}
        <div className="flex flex-col items-center justify-center mb-16 animate-fade-in">
          <div className="relative mb-12">
            <img 
              src={marsPlanet} 
              alt="Mars" 
              className="w-64 h-64 md:w-96 md:h-96 animate-spin-slow drop-shadow-[0_0_60px_rgba(193,68,14,0.6)]"
            />
            
            {/* Orbit lines */}
            <div className="absolute inset-0 border-2 border-secondary/20 rounded-full scale-110 animate-pulse-glow" />
            <div className="absolute inset-0 border border-secondary/10 rounded-full scale-125 animate-pulse-glow" style={{ animationDelay: "1s" }} />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Mission Control Hub
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-2xl">
            Sol 45 - Managing waste recycling operations for sustainable Mars colonies
          </p>
        </div>

        {/* Interactive Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {modules.map((module, index) => (
            <GlassCard
              key={module.title}
              className="cursor-pointer transform hover:scale-105 transition-all duration-300 animate-fade-in flex flex-col items-center justify-center p-8 text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
              glow="cyan"
              onClick={() => navigate(module.path)}
            >
              <module.icon className={`w-12 h-12 mb-4 ${module.color}`} />
              <h3 className="font-semibold">{module.title}</h3>
            </GlassCard>
          ))}
        </div>

        {/* About Section */}
        <div className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <GlassCard glow="mars">
            <h2 className="text-3xl font-bold mb-4 text-primary">Project: Mission Sustainability</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Our mission is to establish a sustainable waste management system for Mars colonies. 
              Through advanced recycling technologies and resource optimization, we transform waste 
              into valuable materials essential for colony expansion and long-term survival.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="glass-panel p-4 text-center">
                <div className="text-3xl font-bold text-primary mb-1">150kg</div>
                <div className="text-sm text-muted-foreground">Daily Waste Processed</div>
              </div>
              <div className="glass-panel p-4 text-center">
                <div className="text-3xl font-bold text-secondary mb-1">85%</div>
                <div className="text-sm text-muted-foreground">Recycling Efficiency</div>
              </div>
              <div className="glass-panel p-4 text-center">
                <div className="text-3xl font-bold text-primary mb-1">45</div>
                <div className="text-sm text-muted-foreground">Mission Days (Sols)</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Home;
