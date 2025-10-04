import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Truck, Factory, Package } from "lucide-react";

const steps = [
  {
    icon: Truck,
    title: "Waste Collection",
    description: "Rover collects waste from Mars habitats",
    percentage: "100%",
    color: "text-primary",
  },
  {
    icon: Factory,
    title: "Processing Station",
    description: "Advanced recycling and material separation",
    percentage: "85%",
    color: "text-secondary",
  },
  {
    icon: Package,
    title: "Usable Materials",
    description: "Transformed into habitat components",
    percentage: "72%",
    color: "text-primary",
  },
];

const ProcessFlow = () => {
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
            Recycling Process Flow
          </h1>
          <p className="text-xl text-muted-foreground">Mars Waste to Resource Pipeline</p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => (
              <div key={step.title} className="relative animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <GlassCard className="h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className={`bg-black/30 p-6 rounded-full mb-6 ${step.color} animate-pulse-glow`}>
                      <step.icon className="w-12 h-12" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    <div className="text-3xl font-bold text-secondary">{step.percentage}</div>
                    <p className="text-sm text-muted-foreground mt-1">Efficiency Rate</p>
                  </div>
                </GlassCard>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-secondary animate-pulse-glow" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Detailed Flow */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <h2 className="text-2xl font-bold mb-6 text-center">Detailed Process Pipeline</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">Step 1: Collection</h4>
                  <p className="text-muted-foreground">
                    Autonomous rovers equipped with sorting mechanisms collect waste from designated zones. 
                    Materials are pre-sorted using AI-powered scanners into categories: metallic, organic, plastic, and electronic.
                  </p>
                  <div className="mt-3 flex gap-3">
                    <span className="glass-panel px-3 py-1 text-sm">150kg/day</span>
                    <span className="glass-panel px-3 py-1 text-sm">4 material types</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-secondary rounded-full animate-pulse-glow" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">Step 2: Processing</h4>
                  <p className="text-muted-foreground">
                    The recycling station uses advanced thermal and chemical processes to break down materials. 
                    Energy-efficient systems powered by solar arrays ensure minimal power consumption.
                  </p>
                  <div className="mt-3 flex gap-3">
                    <span className="glass-panel px-3 py-1 text-sm">85% efficiency</span>
                    <span className="glass-panel px-3 py-1 text-sm">42kWh energy</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 rounded-full p-2 mt-1">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">Step 3: Output</h4>
                  <p className="text-muted-foreground">
                    Processed materials are transformed into usable components: habitat panels, tools, structural alloys, 
                    and growth medium for agriculture. All outputs are cataloged in the inventory system.
                  </p>
                  <div className="mt-3 flex gap-3">
                    <span className="glass-panel px-3 py-1 text-sm">72% yield</span>
                    <span className="glass-panel px-3 py-1 text-sm">8 product types</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default ProcessFlow;
