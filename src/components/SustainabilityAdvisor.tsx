import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Recycle, 
  Leaf, 
  RefreshCw, 
  Shield, 
  Search, 
  Bug,
  ArrowRight,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const SustainabilityAdvisor = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const sustainabilityAdvice = [
    {
      id: "soil",
      title: "Soil Health Management",
      icon: Leaf,
      priority: "high",
      advice: "You grew maize this season. Plant a nitrogen-fixing cover crop like lentils or chickpeas to restore soil fertility naturally.",
      benefits: ["Improved soil nitrogen", "Better soil structure", "Reduced erosion"],
      actionItems: [
        "Select appropriate legume varieties",
        "Plant within 2 weeks of harvest",
        "Monitor soil moisture levels"
      ]
    },
    {
      id: "rotation",
      title: "Crop Rotation Strategy",
      icon: RefreshCw,
      priority: "medium",
      advice: "Last crop: Root vegetables → Recommended next: Legumes or leafy greens to balance soil nutrients and break pest cycles.",
      benefits: ["Disease prevention", "Soil nutrient balance", "Pest disruption"],
      actionItems: [
        "Plan crop sequence for next 3 seasons",
        "Consider market demand",
        "Prepare field for transition"
      ]
    },
    {
      id: "pest",
      title: "Eco-Friendly Pest Control",
      icon: Shield,
      priority: "medium",
      advice: "For sustainable aphid management: Use neem oil spray or introduce beneficial insects like ladybugs and lacewings.",
      benefits: ["Chemical-free approach", "Beneficial insect protection", "Long-term effectiveness"],
      actionItems: [
        "Source organic neem oil",
        "Create beneficial insect habitats",
        "Monitor pest population regularly"
      ]
    }
  ];

  const pestDatabase = [
    {
      id: 1,
      name: "Aphids",
      severity: "medium",
      description: "Small green insects that suck plant juices",
      organicSolution: "Neem oil spray, ladybug introduction, soap water treatment",
      prevention: "Companion planting with marigolds, regular inspection",
      timeOfYear: "Spring to early summer"
    },
    {
      id: 2,
      name: "Caterpillars",
      severity: "high",
      description: "Larvae that feed on leaves and stems",
      organicSolution: "Bacillus thuringiensis (Bt) spray, handpicking, bird attraction",
      prevention: "Row covers during egg-laying season, diverse plantings",
      timeOfYear: "Late spring to fall"
    },
    {
      id: 3,
      name: "Whiteflies",
      severity: "low",
      description: "Tiny white flying insects on leaf undersides",
      organicSolution: "Yellow sticky traps, reflective mulch, parasitic wasps",
      prevention: "Avoid over-fertilization, proper plant spacing",
      timeOfYear: "Warm weather seasons"
    }
  ];

  const filteredPests = pestDatabase.filter(pest =>
    pest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pest.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-destructive bg-destructive/10 border-destructive/20";
      case "medium":
        return "text-warning bg-warning/10 border-warning/20";
      case "low":
        return "text-success bg-success/10 border-success/20";
      default:
        return "text-muted-foreground bg-muted border-border";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-destructive";
      case "medium":
        return "text-warning";
      case "low":
        return "text-success";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <section id="sustainability" className="py-20 bg-gradient-to-br from-sustainability/5 to-eco-friendly/5">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            ♻️ Sustainability Advisor
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get expert advice on sustainable farming practices and eco-friendly pest management
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sustainability Advice */}
          <div>
            <Card className="card-sustainability">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Recycle className="w-5 h-5 text-sustainability" />
                  <span>Sustainability Recommendations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-4">
                  {sustainabilityAdvice.map((item) => (
                    <AccordionItem key={item.id} value={item.id} className="border rounded-lg">
                      <AccordionTrigger className="px-4 hover:no-underline">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sustainability to-eco-friendly flex items-center justify-center">
                            <item.icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold">{item.title}</div>
                            <Badge 
                              variant="outline" 
                              className={`text-xs mt-1 ${getPriorityColor(item.priority)}`}
                            >
                              {item.priority} priority
                            </Badge>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4">
                        <div className="space-y-4">
                          <p className="text-muted-foreground">{item.advice}</p>
                          
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center space-x-1">
                              <CheckCircle className="w-4 h-4 text-success" />
                              <span>Benefits</span>
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {item.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-center space-x-2">
                                  <ArrowRight className="w-3 h-3 text-sustainability" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center space-x-1">
                              <AlertCircle className="w-4 h-4 text-agriculture" />
                              <span>Action Items</span>
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {item.actionItems.map((action, idx) => (
                                <li key={idx} className="flex items-center space-x-2">
                                  <ArrowRight className="w-3 h-3 text-agriculture" />
                                  <span>{action}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Pest Control Database */}
          <div>
            <Card className="card-agricultural">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bug className="w-5 h-5 text-primary" />
                  <span>Organic Pest Control Database</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search pests (e.g., aphids, caterpillars...)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Pest Cards */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredPests.map((pest) => (
                    <div key={pest.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{pest.name}</h4>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getSeverityColor(pest.severity)}`}
                        >
                          {pest.severity}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{pest.description}</p>
                      
                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="font-medium text-sustainability">Organic Solution: </span>
                          <span className="text-muted-foreground">{pest.organicSolution}</span>
                        </div>
                        <div>
                          <span className="font-medium text-agriculture">Prevention: </span>
                          <span className="text-muted-foreground">{pest.prevention}</span>
                        </div>
                        <div>
                          <span className="font-medium text-primary">Active Period: </span>
                          <span className="text-muted-foreground">{pest.timeOfYear}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="pt-4 border-t border-border">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button variant="sustainability" size="sm" className="flex-1">
                      Request Expert Consultation
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Download Pest Guide
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityAdvisor;