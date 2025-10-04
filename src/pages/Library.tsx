import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { BookOpen, Calendar, TrendingUp } from "lucide-react";

const logs = [
  {
    sol: "Sol 42",
    title: "Metallic Waste Processing Milestone",
    description: "Successfully processed 150kg of metallic waste into habitat panels",
    efficiency: "87%",
    date: "2025-03-15",
  },
  {
    sol: "Sol 40",
    title: "Organic Material Recovery",
    description: "Converted 80kg of organic waste into agricultural growth medium",
    efficiency: "72%",
    date: "2025-03-13",
  },
  {
    sol: "Sol 38",
    title: "Electronic Component Salvage",
    description: "Recovered valuable rare earth elements from 45kg electronic waste",
    efficiency: "65%",
    date: "2025-03-11",
  },
  {
    sol: "Sol 35",
    title: "Plastic Recycling Breakthrough",
    description: "New process increases plastic recycling efficiency by 15%",
    efficiency: "78%",
    date: "2025-03-08",
  },
  {
    sol: "Sol 32",
    title: "System Optimization",
    description: "Energy consumption reduced by 12% through process refinement",
    efficiency: "85%",
    date: "2025-03-05",
  },
];

const Library = () => {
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
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Mission Logs & Knowledge Base
          </h1>
          <p className="text-xl text-muted-foreground">Historical data and achievements</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {logs.map((log, index) => (
            <GlassCard 
              key={log.sol} 
              className="animate-fade-in transform hover:scale-[1.02] transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <BookOpen className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-semibold text-secondary">{log.sol}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {log.date}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{log.title}</h3>
                  <p className="text-muted-foreground">{log.description}</p>
                </div>

                <div className="glass-panel px-4 py-3 rounded-lg min-w-[120px]">
                  <div className="flex items-center gap-2 justify-center">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-2xl font-bold text-primary">{log.efficiency}</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-1">Efficiency</p>
                </div>
              </div>
            </GlassCard>
          ))}

          {/* Summary Card */}
          <GlassCard className="animate-fade-in mt-12" style={{ animationDelay: "0.6s" }}>
            <h2 className="text-2xl font-bold mb-6 text-center">Mission Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">650kg</div>
                <p className="text-sm text-muted-foreground">Total Waste Processed</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">78%</div>
                <p className="text-sm text-muted-foreground">Average Efficiency</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">45</div>
                <p className="text-sm text-muted-foreground">Active Mission Days</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Library;
