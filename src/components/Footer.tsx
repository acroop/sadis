import { Leaf, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-sustainability rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SADRISHTI</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Empowering farmers with satellite-assisted insights for sustainable agriculture across the complete crop lifecycle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-primary-foreground/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#modules" className="text-primary-foreground/80 hover:text-white transition-colors">Modules</a></li>
              <li><a href="#knowledge" className="text-primary-foreground/80 hover:text-white transition-colors">Knowledge Base</a></li>
              <li><a href="#contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">🎯 Crop Recommendations</li>
              <li className="text-primary-foreground/80">🌱 Growth Monitoring</li>
              <li className="text-primary-foreground/80">♻️ Sustainability Advice</li>
              <li className="text-primary-foreground/80">🛡️ Pest Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sustainability" />
                <span className="text-primary-foreground/80">support@sadrishti.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-sustainability" />
                <span className="text-primary-foreground/80">+91 99999 99999</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-sustainability" />
                <span className="text-primary-foreground/80">Agricultural Innovation Hub, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2025 SADRISHTI. All rights reserved. Building sustainable farming futures.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;