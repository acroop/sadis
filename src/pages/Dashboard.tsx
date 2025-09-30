import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Thermometer, 
  Droplet, 
  Sun, 
  Wind, 
  Leaf, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Sprout,
  Bug
} from "lucide-react";
import WeatherCard from "@/components/WeatherCard";
import AdvisoryCard from "@/components/AdvisoryCard";
import CropStatusCard from "@/components/CropStatusCard";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-water-light/30">
      {/* शीर्षक */}
      <header className="border-b bg-card/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-growth rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">सदृष्टि</h1>
                <p className="text-sm text-muted-foreground">
                  आपका खेती साथी: बुआई से लेकर फसल कटाई तक, स्थिरता को केंद्र में रखकर
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* स्वागत अनुभाग */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            नमस्ते, राज कुमार जी
          </h2>
          <p className="text-lg text-muted-foreground">
            आज के लिए आपकी 5 एकड़ गेहूं और धान की खेती हेतु व्यक्तिगत सुझाव (हरियाणा)
          </p>
        </div>

        {/* त्वरित आँकड़े */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-success/20 bg-gradient-to-br from-success/5 to-success/10">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Sprout className="w-4 h-4 text-success" />
              </div>
              <div className="text-2xl font-bold text-success">2</div>
              <div className="text-sm text-muted-foreground">सक्रिय फसलें</div>
            </CardContent>
          </Card>
          
          <Card className="border-water/20 bg-gradient-to-br from-water/5 to-water/10">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 bg-water/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Droplet className="w-4 h-4 text-water" />
              </div>
              <div className="text-2xl font-bold text-water">82%</div>
              <div className="text-sm text-muted-foreground">मृदा नमी</div>
            </CardContent>
          </Card>

          <Card className="border-warning/20 bg-gradient-to-br from-warning/5 to-warning/10">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 bg-warning/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Sun className="w-4 h-4 text-warning" />
              </div>
              <div className="text-2xl font-bold text-warning">28°C</div>
              <div className="text-sm text-muted-foreground">तापमान</div>
            </CardContent>
          </Card>

          <Card className="border-info/20 bg-gradient-to-br from-info/5 to-info/10">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 bg-info/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Clock className="w-4 h-4 text-info" />
              </div>
              <div className="text-2xl font-bold text-info">3</div>
              <div className="text-sm text-muted-foreground">लंबित कार्य</div>
            </CardContent>
          </Card>
        </div>

        {/* मुख्य सामग्री */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* बायाँ कॉलम - मौसम और सलाह */}
          <div className="lg:col-span-2 space-y-6">
            <WeatherCard />
            
            {/* तात्कालिक सलाह */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                तात्कालिक सलाह
              </h3>
              <div className="grid gap-4">
                <AdvisoryCard
                  type="irrigation"
                  title="सिंचाई आवश्यक"
                  description="मृदा नमी स्तर के आधार पर आपकी गेहूं की फसल को अगले 24 घंटे में पानी की आवश्यकता है।"
                  priority="high"
                  icon={<Droplet className="w-5 h-5" />}
                />
                <AdvisoryCard
                  type="pest"
                  title="कीट चेतावनी: एफिड्स पाए गए"
                  description="एफिड्स संक्रमण के शुरुआती संकेत मिले हैं। अगले 2 दिनों में अनुशंसित जैविक कीटनाशक का प्रयोग करें।"
                  priority="medium"
                  icon={<Bug className="w-5 h-5" />}
                />
                <AdvisoryCard
                  type="fertilizer"
                  title="उर्वरक प्रयोग शेष"
                  description="फसल की वृद्धि बढ़ाने हेतु नाइट्रोजन युक्त उर्वरक डालें। सर्वोत्तम समय: अगले 3 दिन।"
                  priority="low"
                  icon={<Sprout className="w-5 h-5" />}
                />
              </div>
            </div>
          </div>

          {/* दायाँ कॉलम - फसल स्थिति */}
          <div className="space-y-6">
            <CropStatusCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
