import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { Rocket } from "lucide-react";
import marsPlanet from "@/assets/mars-planet.png";

const About = () => {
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
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <img 
            src={marsPlanet} 
            alt="Mars" 
            className="w-48 h-48 mx-auto mb-8 animate-spin-slow drop-shadow-[0_0_60px_rgba(193,68,14,0.6)]"
          />
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Mission Sustainability
          </h1>
          <p className="text-2xl text-muted-foreground">Building a Sustainable Future on Mars</p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Rocket className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Our Vision</h2>
                <p className="text-muted-foreground">
                  To establish a fully sustainable waste management ecosystem that supports 
                  long-term human habitation on Mars through innovative recycling and resource optimization.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Mars colonies face unique challenges in waste management. Every kilogram of material 
              transported from Earth is precious, making it crucial to maximize resource utilization 
              and minimize waste. Our mission addresses this by converting waste into valuable resources.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-4">
                <h3 className="font-semibold text-primary mb-2">Resource Scarcity</h3>
                <p className="text-sm text-muted-foreground">
                  Limited supply chains make recycling essential for colony survival
                </p>
              </div>
              <div className="glass-panel p-4">
                <h3 className="font-semibold text-secondary mb-2">Energy Efficiency</h3>
                <p className="text-sm text-muted-foreground">
                  Solar-powered systems optimize energy usage in Martian conditions
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-3xl font-bold mb-4">Our Technology</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Advanced Sorting Systems</h4>
                  <p className="text-sm text-muted-foreground">
                    AI-powered waste categorization and separation for maximum efficiency
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-secondary rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Thermal Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    High-efficiency thermal systems for material breakdown and transformation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Resource Synthesis</h4>
                  <p className="text-sm text-muted-foreground">
                    Converting recycled materials into construction components and tools
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Credits Scroll */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <h2 className="text-3xl font-bold mb-6 text-center">Mission Credits</h2>
            <div className="space-y-6 text-center">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Mission Control Team</h3>
                <p className="text-muted-foreground">Dr. Sarah Chen • Commander Alex Rivera • Dr. James Park • Lt. Maya Johnson</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-secondary mb-2">Technology Partners</h3>
                <p className="text-muted-foreground">Mars Engineering Division • Sustainability Research Lab</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Mission Support</h3>
                <p className="text-muted-foreground">International Space Coalition • Advanced Materials Institute</p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-sm text-muted-foreground">
                  © 2025 Mission Sustainability • Mars Colony Operations
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default About;
