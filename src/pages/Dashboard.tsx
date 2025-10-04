import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Activity, Zap, Recycle } from "lucide-react";

const wasteData = [
  { sol: "Sol 40", waste: 120 },
  { sol: "Sol 41", waste: 135 },
  { sol: "Sol 42", waste: 150 },
  { sol: "Sol 43", waste: 142 },
  { sol: "Sol 44", waste: 155 },
  { sol: "Sol 45", waste: 148 },
];

const materialsData = [
  { material: "Metal", recovered: 45 },
  { material: "Plastic", recovered: 38 },
  { material: "Organic", recovered: 25 },
  { material: "Electronic", recovered: 15 },
];

const storageData = [
  { name: "Used", value: 65 },
  { name: "Available", value: 35 },
];

const COLORS = ["#E27B58", "#00D9FF", "#C1440E", "#0EA5E9"];

const Dashboard = () => {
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
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Sol 45 - Mission Status
          </h1>
          <p className="text-xl text-muted-foreground">Martian Standard Time: 14:32</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="animate-fade-in">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Waste Collected</p>
                <p className="text-4xl font-bold text-primary mb-2">148kg</p>
                <p className="text-sm text-secondary">+8% from yesterday</p>
              </div>
              <div className="bg-primary/20 p-3 rounded-lg">
                <Recycle className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="mt-4 h-2 bg-black/30 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full" style={{ width: "85%" }} />
            </div>
          </GlassCard>

          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Recycling Efficiency</p>
                <p className="text-4xl font-bold text-secondary mb-2">85%</p>
                <p className="text-sm text-primary">Target: 80%</p>
              </div>
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Activity className="w-8 h-8 text-secondary" />
              </div>
            </div>
            <div className="mt-4 h-2 bg-black/30 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-secondary to-secondary/60 rounded-full animate-pulse-glow" style={{ width: "85%" }} />
            </div>
          </GlassCard>

          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Energy Used</p>
                <p className="text-4xl font-bold text-primary mb-2">42kWh</p>
                <p className="text-sm text-secondary">-5% optimized</p>
              </div>
              <div className="bg-primary/20 p-3 rounded-lg">
                <Zap className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="mt-4 h-2 bg-black/30 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: "70%" }} />
            </div>
          </GlassCard>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Line Chart */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-semibold mb-4 text-foreground">Waste Processed Over Sols</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={wasteData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="sol" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                />
                <Line type="monotone" dataKey="waste" stroke="#00D9FF" strokeWidth={3} dot={{ fill: "#00D9FF", r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Bar Chart */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h3 className="text-xl font-semibold mb-4 text-foreground">Materials Recovered</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={materialsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="material" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                />
                <Bar dataKey="recovered" fill="#E27B58" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Pie Chart */}
        <GlassCard className="animate-fade-in max-w-2xl mx-auto" style={{ animationDelay: "0.5s" }}>
          <h3 className="text-xl font-semibold mb-4 text-foreground text-center">Storage Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={storageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {storageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
