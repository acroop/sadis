import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  Wheat, 
  Droplet, 
  Sun,
  TrendingUp,
  Calendar,
  Target
} from "lucide-react";

const CropStatusCard = () => {
  const crops = [
    {
      name: "गेहूँ",
      variety: "HD-2967",
      area: "3 एकड़",
      stage: "टिलरिंग",
      progress: 65,
      health: "उत्कृष्ट",
      daysToHarvest: 45,
      expectedYield: "4.2 टन/एकड़",
      icon: <Wheat className="w-5 h-5" />,
      color: "success"
    },
    {
      name: "धान",
      variety: "बासमती 1121",
      area: "2 एकड़", 
      stage: "वनस्पतिक",
      progress: 40,
      health: "अच्छा",
      daysToHarvest: 85,
      expectedYield: "3.8 टन/एकड़",
      icon: <Leaf className="w-5 h-5" />,
      color: "water"
    }
  ];

  const getHealthColor = (health: string) => {
    switch (health.toLowerCase()) {
      case "उत्कृष्ट": return "success";
      case "अच्छा": return "info";
      case "सामान्य": return "warning";
      case "खराब": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        <Leaf className="w-5 h-5 text-success" />
        फ़सल स्थिति
      </h3>
      
      {crops.map((crop, index) => (
        <Card key={index} className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  crop.color === "success" ? "bg-success/10 text-success" : "bg-water/10 text-water"
                }`}>
                  {crop.icon}
                </div>
                <div>
                  <div className="font-semibold">{crop.name}</div>
                  <div className="text-sm text-muted-foreground font-normal">{crop.variety} • {crop.area}</div>
                </div>
              </div>
              <Badge 
                variant="outline" 
                className={`${
                  getHealthColor(crop.health) === "success" ? "border-success/50 text-success" :
                  getHealthColor(crop.health) === "info" ? "border-info/50 text-info" :
                  getHealthColor(crop.health) === "warning" ? "border-warning/50 text-warning" :
                  "border-destructive/50 text-destructive"
                }`}
              >
                {crop.health}
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* वृद्धि प्रगति */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">विकास अवस्था: {crop.stage}</span>
                <span className="text-sm text-muted-foreground">{crop.progress}%</span>
              </div>
              <Progress value={crop.progress} className="h-2" />
            </div>
            
            {/* मुख्य आँकड़े */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">कटाई तक:</span>
                <span className="font-medium">{crop.daysToHarvest} दिन</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">अनुमानित:</span>
                <span className="font-medium">{crop.expectedYield}</span>
              </div>
            </div>
            
            {/* पर्यावरणीय स्थितियाँ */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 p-2 bg-water-light/50 rounded-lg">
                <Droplet className="w-4 h-4 text-water" />
                <div>
                  <div className="text-xs text-muted-foreground">मृदा नमी</div>
                  <div className="text-sm font-medium">संतुलित</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-warning/10 rounded-lg">
                <Sun className="w-4 h-4 text-warning" />
                <div>
                  <div className="text-xs text-muted-foreground">धूप</div>
                  <div className="text-sm font-medium">8.2 घंटे</div>
                </div>
              </div>
            </div>
            
            {/* उत्पादन रुझान */}
            <div className="flex items-center gap-2 p-2 bg-success/5 rounded-lg border border-success/20">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm text-success font-medium">
                पिछले सीज़न की तुलना में +12% अधिक उत्पादन अनुमान
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
      
      {/* खेत का अवलोकन */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg">खेत का अवलोकन</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">कुल खेती का क्षेत्र</span>
            <span className="font-medium">5 एकड़</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">औसत मृदा स्वास्थ्य स्कोर</span>
            <Badge variant="outline" className="border-success/50 text-success">8.3/10</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">जल उपयोग दक्षता</span>
            <Badge variant="outline" className="border-info/50 text-info">92%</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">अनुमानित कुल उत्पादन</span>
            <span className="font-medium text-success">20.2 टन</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CropStatusCard;
