import { useState } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator as CalcIcon } from "lucide-react";

const Calculator = () => {
  const [wasteType, setWasteType] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<{ recoverable: number; alloy: number } | null>(null);

  const calculateRecovery = () => {
    const w = parseFloat(weight);
    if (!w || !wasteType) return;

    const efficiencyRates: Record<string, number> = {
      metal: 0.75,
      plastic: 0.60,
      organic: 0.45,
      electronic: 0.55,
    };

    const rate = efficiencyRates[wasteType] || 0.5;
    const recoverable = w * rate;
    const alloy = recoverable * 0.8;

    setResult({ recoverable, alloy });
  };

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
            Resource Estimator
          </h1>
          <p className="text-xl text-muted-foreground">Calculate potential material recovery</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <GlassCard className="animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <CalcIcon className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold">Recovery Calculator</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Waste Type</label>
                <Select value={wasteType} onValueChange={setWasteType}>
                  <SelectTrigger className="bg-black/20 border-white/10">
                    <SelectValue placeholder="Select waste type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metal">Metallic Waste</SelectItem>
                    <SelectItem value="plastic">Plastic Waste</SelectItem>
                    <SelectItem value="organic">Organic Waste</SelectItem>
                    <SelectItem value="electronic">Electronic Waste</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                <Input
                  type="number"
                  placeholder="Enter weight in kilograms"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="bg-black/20 border-white/10"
                />
              </div>

              <Button
                onClick={calculateRecovery}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-6"
                disabled={!wasteType || !weight}
              >
                Calculate Recovery
              </Button>
            </div>

            {result && (
              <div className="mt-8 space-y-4 animate-fade-in">
                <div className="glass-panel p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Recoverable Material:</span>
                    <span className="text-3xl font-bold text-secondary">{result.recoverable.toFixed(2)} kg</span>
                  </div>
                  <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-secondary to-secondary/60 rounded-full animate-pulse-glow" 
                      style={{ width: `${(result.recoverable / parseFloat(weight)) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Usable Alloy Output:</span>
                    <span className="text-3xl font-bold text-primary">{result.alloy.toFixed(2)} kg</span>
                  </div>
                  <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full animate-pulse-glow" 
                      style={{ width: `${(result.alloy / parseFloat(weight)) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-lg bg-primary/10">
                  <p className="text-sm text-center text-muted-foreground">
                    This material could produce approximately <span className="text-primary font-semibold">{Math.floor(result.alloy / 5)}</span> habitat panels
                  </p>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
