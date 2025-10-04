import { useState } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Trash2, Cog, Package2, Sparkles } from "lucide-react";
import { toast } from "sonner";

const wasteItems = [
  { id: 1, name: "Metal Scrap", icon: "🔩", type: "metal" },
  { id: 2, name: "Plastic Bottle", icon: "🧴", type: "plastic" },
  { id: 3, name: "Food Waste", icon: "🍎", type: "organic" },
  { id: 4, name: "Circuit Board", icon: "💾", type: "electronic" },
];

const products = [
  { name: "Habitat Panel", icon: "🏗️", materials: ["metal"] },
  { name: "Tool Kit", icon: "🔧", materials: ["metal", "electronic"] },
  { name: "Growth Medium", icon: "🌱", materials: ["organic"] },
  { name: "Component Parts", icon: "⚙️", materials: ["plastic", "electronic"] },
];

const Game = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  const handleItemClick = (type: string) => {
    if (processing) return;
    setSelectedItems([...selectedItems, type]);
    toast.success("Item added to recycling machine!");
  };

  const processWaste = () => {
    if (selectedItems.length === 0) {
      toast.error("Add items to recycle first!");
      return;
    }

    setProcessing(true);
    setProgress(0);
    setResult(null);

    // Simulate processing animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Determine result based on materials
          const matchedProduct = products.find((product) =>
            product.materials.every((material) => selectedItems.includes(material))
          );

          const finalResult = matchedProduct ? matchedProduct.name : "Basic Materials";
          setResult(finalResult);
          setProcessing(false);
          toast.success(`Created: ${finalResult}!`, {
            icon: matchedProduct ? matchedProduct.icon : "📦",
          });
          
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const reset = () => {
    setSelectedItems([]);
    setProgress(0);
    setResult(null);
    setProcessing(false);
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
            Recycling Products Game
          </h1>
          <p className="text-xl text-muted-foreground">Drag & drop waste to create useful items</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Waste Selection */}
          <GlassCard className="animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Trash2 className="w-6 h-6 text-secondary" />
              <h2 className="text-2xl font-bold">Available Waste</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {wasteItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.type)}
                  disabled={processing}
                  className="glass-panel p-6 text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-5xl mb-3">{item.icon}</div>
                  <div className="font-semibold">{item.name}</div>
                </button>
              ))}
            </div>

            <div className="mt-6 glass-panel p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Selected Items:</p>
              <div className="flex flex-wrap gap-2">
                {selectedItems.length > 0 ? (
                  selectedItems.map((item, i) => (
                    <span key={i} className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="text-muted-foreground text-sm">None selected</span>
                )}
              </div>
            </div>
          </GlassCard>

          {/* Processing Machine */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-3 mb-6">
              <Cog className={`w-6 h-6 text-primary ${processing ? "animate-spin" : ""}`} />
              <h2 className="text-2xl font-bold">Recycling Machine</h2>
            </div>

            <div className="glass-panel p-8 rounded-lg mb-6 min-h-[200px] flex flex-col items-center justify-center">
              {!processing && !result && (
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4 animate-pulse-glow" />
                  <p className="text-muted-foreground">Ready to process waste</p>
                </div>
              )}

              {processing && (
                <div className="w-full">
                  <div className="text-center mb-4">
                    <Cog className="w-16 h-16 text-secondary mx-auto mb-4 animate-spin" />
                    <p className="text-secondary font-semibold">Processing...</p>
                  </div>
                  <div className="h-4 bg-black/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300 animate-pulse-glow"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-center mt-2 text-sm text-muted-foreground">{progress}%</p>
                </div>
              )}

              {result && !processing && (
                <div className="text-center animate-fade-in">
                  <Package2 className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse-glow" />
                  <h3 className="text-2xl font-bold text-primary mb-2">{result}</h3>
                  <p className="text-muted-foreground">Successfully created!</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Button
                onClick={processWaste}
                disabled={processing || selectedItems.length === 0}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-6"
              >
                {processing ? "Processing..." : "Start Recycling"}
              </Button>

              <Button
                onClick={reset}
                variant="outline"
                className="w-full border-white/10 hover:bg-white/5"
              >
                Reset
              </Button>
            </div>
          </GlassCard>
        </div>

        {/* Products Guide */}
        <GlassCard className="max-w-6xl mx-auto mt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h3 className="text-xl font-bold mb-4 text-center">Available Products</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((product) => (
              <div key={product.name} className="glass-panel p-4 text-center">
                <div className="text-4xl mb-2">{product.icon}</div>
                <div className="font-semibold text-sm mb-2">{product.name}</div>
                <div className="flex flex-wrap gap-1 justify-center">
                  {product.materials.map((mat) => (
                    <span key={mat} className="bg-secondary/20 text-secondary px-2 py-0.5 rounded-full text-xs">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Game;
