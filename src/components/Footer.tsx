import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: [
      "Label Approvals",
      "Licensing & Permits",
      "Compliance Counsel",
      "Import/Export",
      "Business Transactions",
    ],
    Industries: [
      "Wineries",
      "Breweries",
      "Distilleries",
      "Cideries & Meaderies",
      "Food Manufacturers",
    ],
    Resources: [
      "Blog",
      "Testimonials",
      "Client Portal",
      "Veteran Discount",
      "FAQs",
    ],
  };

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">LZ</span>
              </div>
              <div className="ml-3">
                <div className="text-lg font-semibold">Lindsey Zahn P.C.</div>
                <div className="text-sm text-secondary-foreground/70">Alcohol + Food Law</div>
              </div>
            </a>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
              Leading law firm specializing in alcohol beverage and food law, serving clients
              from multinationals to family-owned startups.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-sm">New York, NY</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel: (555) 123-4567" className="text-sm">(555) 123-4567</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto: info@zahnlawpc.com" className="text-sm">info@zahnlawpc.com</a>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-secondary-foreground/70 hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-foreground/60 text-sm">
            © {currentYear} Lindsey Zahn P.C. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-secondary-foreground/60 hover:text-primary transition-colors duration-300 text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-secondary-foreground/60 hover:text-primary transition-colors duration-300 text-sm"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
