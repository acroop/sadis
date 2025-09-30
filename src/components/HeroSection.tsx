import { Button } from "@/components/ui/button";
import { ArrowRight, Sprout, Target, Recycle } from "lucide-react";
import heroImage from "@/assets/hero-agriculture.jpg";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: Target,
      title: "Pre-Sowing",
      description: "Smart crop recommendations"
    },
    {
      icon: Sprout,
      title: "In-Season",
      description: "Growth monitoring & alerts"
    },
    {
      icon: Recycle,
      title: "Post-Harvest",
      description: "Sustainability guidance"
    }
  ];

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-background to-accent/30"
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-sustainability/10 border border-sustainability/20">
                <span className="text-sm font-medium text-sustainability">
                  🌱 Sustainable Agriculture Platform
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary to-agriculture bg-clip-text text-transparent">
                  SADRISHTI
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
                Your Farming Partner: From Pre-Sowing to Post-Harvest, 
                <span className="text-sustainability font-semibold"> With Sustainability at Core</span>
              </p>

              <p className="text-lg text-muted-foreground">
                Satellite-Assisted Data-driven Recommendations & Insights for 
                Sustainable Harvesting and Technological Intervention
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sustainability to-agriculture flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{feature.title}</div>
                    <div className="text-xs text-muted-foreground">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group" onClick={() => navigate("/login")}>
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-sustainability">500+</div>
                <div className="text-sm text-muted-foreground">Farmers Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-agriculture">25%</div>
                <div className="text-sm text-muted-foreground">Yield Increase</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">30%</div>
                <div className="text-sm text-muted-foreground">Cost Reduction</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage}
                alt="Modern farmer using technology in agricultural field"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-success to-sustainability flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Real-time Monitoring</div>
                  <div className="text-sm text-success">All systems active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;