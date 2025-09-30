import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Leaf } from "lucide-react";

const crops = [
  {
    id: 1,
    name: "Sugarcane",
    type: "Water Intensive",
    yield: "5.0 tons/acre",
    profit: "₹25,000",
    sustainability: 2,
    color: "from-purple-500 to-pink-500",
    description: "Requires high irrigation, moderate profitability",
    features: ["High water demand", "Good market rate", "Labor intensive"]
  },
  {
    id: 2,
    name: "Cotton",
    type: "Commercial Crop",
    yield: "2.0 tons/acre",
    profit: "₹32,000",
    sustainability: 3,
    color: "from-gray-500 to-slate-700",
    description: "Cash crop but depletes soil nutrients",
    features: ["High demand in textile industry", "Sensitive to pests", "Soil nutrient depletion"]
  },
  {
    id: 3,
    name: "Tobacco",
    type: "High Profit / Low Sustainability",
    yield: "1.5 tons/acre",
    profit: "₹50,000",
    sustainability: 1,
    color: "from-red-500 to-orange-700",
    description: "Very profitable but environmentally harmful",
    features: ["High profit margins", "Health concerns", "Soil degrading"]
  }
];

const getSustainabilityBadge = (level: number) => (
  <Badge variant="secondary" className="bg-sustainability/10 text-sustainability border-sustainability/20">
    {"⭐".repeat(level)}
  </Badge>
);

const DetailedAnalysis = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background to-accent/20">
      <div className="container mx-auto px-4 lg:px-6">
        <h2 className="text-3xl font-bold text-center mb-10">🌾 Detailed Crop Analysis</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {crops.map((crop) => (
            <Card key={crop.id} className="card-agricultural hover:scale-[1.02] transition-transform">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Icon substitute */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${crop.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-lg">{crop.name[0]}</span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{crop.name}</h3>
                    <p className="text-sm text-sustainability font-medium">{crop.type}</p>
                    <p className="text-sm text-muted-foreground">{crop.description}</p>

                    <div className="mt-4 grid sm:grid-cols-3 gap-4">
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

                    <div className="mt-4 flex flex-wrap gap-2">
                      {crop.features.map((f, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {f}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedAnalysis;
