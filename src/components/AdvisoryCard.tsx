import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

interface AdvisoryCardProps {
  type: "irrigation" | "pest" | "fertilizer" | "general";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  icon: ReactNode;
}

const AdvisoryCard = ({ type, title, description, priority, icon }: AdvisoryCardProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "success";
      default: return "secondary";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "irrigation": return "water";
      case "pest": return "destructive";
      case "fertilizer": return "success";
      default: return "primary";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertCircle className="w-4 h-4" />;
      case "medium": return <Clock className="w-4 h-4" />;
      case "low": return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <Card className={`border-l-4 ${
      type === "irrigation" ? "border-l-water" :
      type === "pest" ? "border-l-destructive" :
      type === "fertilizer" ? "border-l-success" :
      "border-l-primary"
    } hover:shadow-md transition-all duration-200`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              type === "irrigation" ? "bg-water/10 text-water" :
              type === "pest" ? "bg-destructive/10 text-destructive" :
              type === "fertilizer" ? "bg-success/10 text-success" :
              "bg-primary/10 text-primary"
            }`}>
              {icon}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-foreground">{title}</h4>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${
                    priority === "high" ? "border-destructive/50 text-destructive" :
                    priority === "medium" ? "border-warning/50 text-warning" :
                    "border-success/50 text-success"
                  }`}
                >
                  <span className="mr-1">{getPriorityIcon(priority)}</span>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                {description}
              </p>
              
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-xs">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  Mark as Done
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdvisoryCard;