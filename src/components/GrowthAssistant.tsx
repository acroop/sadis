import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Sprout, 
  TreePine, 
  Flower, 
  Wheat, 
  Droplets, 
  Bug, 
  Leaf,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const GrowthAssistant = () => {
  const growthStages = [
    {
      stage: "Germination",
      icon: Sprout,
      status: "completed",
      progress: 100,
      duration: "7-14 days",
      description: "Seeds have sprouted successfully"
    },
    {
      stage: "Vegetative",
      icon: TreePine,
      status: "completed",
      progress: 100,
      duration: "30-45 days",
      description: "Strong leaf and stem development"
    },
    {
      stage: "Flowering",
      icon: Flower,
      status: "active",
      progress: 65,
      duration: "15-25 days",
      description: "Currently in flowering phase"
    },
    {
      stage: "Harvest",
      icon: Wheat,
      status: "upcoming",
      progress: 0,
      duration: "7-10 days",
      description: "Estimated harvest in 2 weeks"
    }
  ];

  const alerts = [
    {
      id: 1,
      type: "irrigation",
      priority: "high",
      icon: Droplets,
      title: "Irrigation Alert",
      message: "No rain forecasted for 5 days, irrigate in 48 hours.",
      timeAgo: "2 hours ago",
      action: "Schedule irrigation"
    },
    {
      id: 2,
      type: "pest",
      priority: "medium",
      icon: Bug,
      title: "Pest Alert",
      message: "High humidity = Blight risk. Monitor crops closely.",
      timeAgo: "4 hours ago",
      action: "Inspect crops"
    },
    {
      id: 3,
      type: "nutrient",
      priority: "low",
      icon: Leaf,
      title: "Nutrient Advice",
      message: "Flowering stage – Apply compost for better yield.",
      timeAgo: "1 day ago",
      action: "Apply fertilizer"
    }
  ];

  const getStageStatus = (status: string) => {
    switch (status) {
      case "completed":
        return { color: "text-success", bgColor: "bg-success/10", icon: CheckCircle };
      case "active":
        return { color: "text-agriculture", bgColor: "bg-agriculture/10", icon: Clock };
      case "upcoming":
        return { color: "text-muted-foreground", bgColor: "bg-muted", icon: Clock };
      default:
        return { color: "text-muted-foreground", bgColor: "bg-muted", icon: Clock };
    }
  };

  const getAlertPriority = (priority: string) => {
    switch (priority) {
      case "high":
        return { color: "text-destructive", bgColor: "bg-destructive/10", border: "border-destructive/20" };
      case "medium":
        return { color: "text-warning", bgColor: "bg-warning/10", border: "border-warning/20" };
      case "low":
        return { color: "text-success", bgColor: "bg-success/10", border: "border-success/20" };
      default:
        return { color: "text-muted-foreground", bgColor: "bg-muted", border: "border-border" };
    }
  };

  return (
    <section id="growth" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            🌱 Growth Assistant
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Monitor your crop growth stages and receive real-time alerts for optimal farming decisions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Growth Timeline */}
          <div>
            <Card className="card-agricultural">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sprout className="w-5 h-5 text-agriculture" />
                  <span>Crop Growth Timeline</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {growthStages.map((stage, index) => {
                  const statusConfig = getStageStatus(stage.status);
                  const StatusIcon = statusConfig.icon;
                  
                  return (
                    <div key={index} className="relative">
                      {/* Connection Line */}
                      {index < growthStages.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
                      )}
                      
                      <div className="flex items-start space-x-4">
                        {/* Stage Icon */}
                        <div className={`w-12 h-12 rounded-full ${statusConfig.bgColor} flex items-center justify-center border-2 border-border relative z-10`}>
                          <stage.icon className={`w-6 h-6 ${statusConfig.color}`} />
                        </div>
                        
                        {/* Stage Details */}
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-lg">{stage.stage}</h3>
                            <div className="flex items-center space-x-2">
                              <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                              <Badge 
                                variant="outline" 
                                className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}
                              >
                                {stage.status}
                              </Badge>
                            </div>
                          </div>
                          
                          <p className="text-muted-foreground text-sm">{stage.description}</p>
                          <p className="text-xs text-muted-foreground">Duration: {stage.duration}</p>
                          
                          {/* Progress Bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{stage.progress}%</span>
                            </div>
                            <Progress value={stage.progress} className="h-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Alerts & Notifications */}
          <div>
            <Card className="card-agricultural">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  <span>Active Alerts</span>
                  <Badge variant="secondary" className="ml-auto">
                    {alerts.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {alerts.map((alert) => {
                  const priorityConfig = getAlertPriority(alert.priority);
                  
                  return (
                    <div 
                      key={alert.id} 
                      className={`p-4 rounded-lg border ${priorityConfig.bgColor} ${priorityConfig.border} hover:shadow-md transition-shadow`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-lg ${priorityConfig.bgColor} flex items-center justify-center`}>
                          <alert.icon className={`w-5 h-5 ${priorityConfig.color}`} />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{alert.title}</h4>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${priorityConfig.color} border-current`}
                            >
                              {alert.priority}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-muted-foreground">{alert.message}</p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{alert.timeAgo}</span>
                            <button className={`text-xs font-medium ${priorityConfig.color} hover:underline`}>
                              {alert.action}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* Summary Card */}
                <div className="mt-6 p-4 bg-gradient-to-r from-sustainability/5 to-agriculture/5 rounded-lg border border-sustainability/20">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-sustainability" />
                    <span className="font-medium">Overall Health Status</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your crops are in good health with active monitoring. 
                    Address the irrigation alert within 48 hours for optimal growth.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthAssistant;