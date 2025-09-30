import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  Wind, 
  Droplet, 
  Thermometer,
  Eye,
  Gauge
} from "lucide-react";

const WeatherCard = () => {
  const weatherData = [
    { day: "आज", temp: "28°C", condition: "आंशिक रूप से बादल", rain: "20%", icon: <Cloud className="w-5 h-5" /> },
    { day: "कल", temp: "31°C", condition: "धूप", rain: "5%", icon: <Sun className="w-5 h-5" /> },
    { day: "दिन 3", temp: "26°C", condition: "हल्की बारिश", rain: "70%", icon: <CloudRain className="w-5 h-5" /> },
    { day: "दिन 4", temp: "29°C", condition: "आंशिक रूप से बादल", rain: "15%", icon: <Cloud className="w-5 h-5" /> },
  ];

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-warning" />
          मौसम पूर्वानुमान - कोलकाता, पश्चिम बंगाल
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* वर्तमान मौसम */}
        <div className="mb-6 p-4 bg-gradient-sky rounded-lg ">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">28°C</div>
              <div className="text-lg opacity-90">आंशिक रूप से बादल</div>
              <div className="text-sm opacity-80">महसूस तापमान: 31°C</div>
            </div>
            <div className="text-right">
              <Cloud className="w-12 h-12 mb-2" />
              <Badge variant="secondary" className="bg-white/20  border-white/30">
                वर्षा: 20%
              </Badge>
            </div>
          </div>
          
          {/* मौसम विवरण */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4" />
              <span>हवा: 12 किमी/घंटा</span>
            </div>
            <div className="flex items-center gap-2">
              <Droplet className="w-4 h-4" />
              <span>नमी: 65%</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>दृश्यता: 10 किमी</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              <span>दबाव: 1013 mb</span>
            </div>
          </div>
        </div>

        {/* 4-दिन का पूर्वानुमान */}
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground">4-दिन का पूर्वानुमान</h4>
          {weatherData.map((day, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-water-light rounded-full flex items-center justify-center text-water">
                  {day.icon}
                </div>
                <div>
                  <div className="font-medium">{day.day}</div>
                  <div className="text-sm text-muted-foreground">{day.condition}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-lg">{day.temp}</div>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${
                    parseInt(day.rain) > 50 
                      ? "border-info/50 text-info" 
                      : "border-muted-foreground/30 text-muted-foreground"
                  }`}
                >
                  {day.rain}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* मौसम सलाह */}
        <div className="mt-4 p-3 bg-accent/50 rounded-lg">
          <div className="text-sm font-medium text-accent-foreground mb-1">मौसम सलाह</div>
          <div className="text-xs text-muted-foreground">
            दिन 3 को हल्की बारिश की संभावना है। इनडोर गतिविधियों की योजना बनाएं और संवेदनशील फसलों की सुरक्षा करें।
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
