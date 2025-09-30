import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Wheat, 
  Cherry, 
  Apple, 
  TrendingUp, 
  DollarSign, 
  Leaf,
  MapPin,
  TestTube,
  Wallet
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const RecommendationEngine = () => {
  const [formData, setFormData] = useState({
    location: "",
    soilType: "",
    budget: ""
  });

  // Recommendations will be shown immediately with defaults
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const navigate = useNavigate();

  // Default recommendations (examples)
  const baseRecommendations = [
    {
      id: 1,
      name: "Wheat",
      type: "High Yield Choice",
      icon: Wheat,
      yield: "3.5 tons/acre",
      profit: "₹35,000",
      sustainability: 2,
      color: "from-yellow-500 to-orange-500",
      description: "Best for maximizing harvest quantity",
      features: ["Drought resistant", "High market demand", "Quick harvest cycle"]
    },
    {
      id: 2,
      name: "Maize",
      type: "High Profit Choice",
      icon: Cherry,
      yield: "2.8 tons/acre",
      profit: "₹45,000",
      sustainability: 3,
      color: "from-green-500 to-yellow-500",
      description: "Optimal balance of yield and market price",
      features: ["Premium market rates", "Multiple uses", "Weather adaptable"]
    },
    {
      id: 3,
      name: "Millets",
      type: "Sustainable Choice",
      icon: Apple,
      yield: "2.2 tons/acre",
      profit: "₹28,000",
      sustainability: 4,
      color: "from-green-600 to-emerald-600",
      description: "Environmentally friendly with long-term benefits",
      features: ["Soil enriching", "Low water needs", "Climate resilient"]
    }
  ];

  // Special recommendation for Rice
  const riceRecommendation = {
    id: 4,
    name: "Rice",
    type: "Sustainable Choice",
    icon: Wheat, // ideally replace with a rice icon if you have one
    yield: "3.0 tons/acre",
    profit: "₹40,000",
    sustainability: 5,
    color: "from-blue-500 to-green-500",
    description: "Best suited for alluvial soil with high water retention",
    features: ["High adaptability in West Bengal", "Strong demand", "Nutrient rich soil utilization"]
  };

  // Run once on mount → show example recommendations first
  useState(() => {
    setRecommendations(baseRecommendations);
  });

  // When button clicked → check conditions
  const handleRecommendations = () => {
    const loc = formData.location.toLowerCase().trim();
    const soil = formData.soilType.toLowerCase().trim();
    const budget = parseInt(formData.budget.replace(/\D/g, "")) || 0;

    if (loc.includes("kolkata") && soil.includes("alluvial") && budget >= 50000) {
      // Special case: show Wheat (upgraded) + Rice
      setRecommendations([
        { ...baseRecommendations[0], sustainability: 5, type: "Sustainable Choice" },
        riceRecommendation
      ]);
    } else {
      // Fall back to default examples
      setRecommendations(baseRecommendations);
    }
  };

  const getSustainabilityBadge = (level: number) => {
    const stars = "⭐".repeat(level);
    return (
      <Badge variant="secondary" className="bg-sustainability/10 text-sustainability border-sustainability/20">
        {stars}
      </Badge>
    );
  };

  return (
    <section id="recommendation" className="py-20 bg-gradient-to-br from-background to-accent/20">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            🎯 Recommendation Engine
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized crop recommendations based on your location, soil conditions, and budget
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <Card className="card-agricultural">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Farm Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>Location</span>
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., Punjab, India"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="soil" className="flex items-center space-x-1">
                    <TestTube className="w-4 h-4" />
                    <span>Soil Type</span>
                  </Label>
                  <Input
                    id="soil"
                    placeholder="e.g., Loamy, Sandy"
                    value={formData.soilType}
                    onChange={(e) => setFormData({...formData, soilType: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget" className="flex items-center space-x-1">
                    <Wallet className="w-4 h-4" />
                    <span>Budget</span>
                  </Label>
                  <Input
                    id="budget"
                    placeholder="e.g., ₹50,000"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  />
                </div>

                <Button 
                  variant="agricultural" 
                  className="w-full"
                  onClick={handleRecommendations}
                >
                  Get Recommendations
                </Button>

                {/* <Button variant="agricultural" className="w-full">
                  Upload File
                </Button> */}
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <div className="lg:col-span-2">
            <div className="grid gap-6">
              {recommendations.map((crop) => (
                <Card key={crop.id} className="card-agricultural hover:scale-[1.02] transition-transform">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Icon & Basic Info */}
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${crop.color} flex items-center justify-center shadow-lg`}>
                          <crop.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{crop.name}</h3>
                          <p className="text-sm text-sustainability font-medium">{crop.type}</p>
                          <p className="text-sm text-muted-foreground">{crop.description}</p>
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="flex-1 grid sm:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-accent/50 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-agriculture mx-auto mb-1" />
                          <div className="font-semibold text-sm">Yield</div>
                          <div className="text-lg font-bold text-agriculture">{crop.yield}</div>
                        </div>

                        <div className="text-center p-3 bg-accent/50 rounded-lg">
                          <DollarSign className="w-5 h-5 text-success mx-auto mb-1" />
                          <div className="font-semibold text-sm">Profit</div>
                          <div className="text-lg font-bold text-success">{crop.profit}</div>
                        </div>

                        <div className="text-center p-3 bg-accent/50 rounded-lg">
                          <Leaf className="w-5 h-5 text-sustainability mx-auto mb-1" />
                          <div className="font-semibold text-sm">Sustainability</div>
                          <div className="mt-1">{getSustainabilityBadge(crop.sustainability)}</div>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex flex-wrap gap-2">
                        {crop.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            
        {recommendations.length > 0 && (
          <div className="mt-6 text-center">
            <Button variant="sustainability" size="lg" onClick={() => navigate("/analysis")}>
              View Detailed Analysis
            </Button>
          </div>
        )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecommendationEngine;
