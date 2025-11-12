import { FileText, Building2, Shield, BookOpen, Briefcase, Globe } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: "Label Approvals",
      description: "TTB COLA applications and FDA food labeling compliance",
    },
    {
      icon: Building2,
      title: "Licensing & Permits",
      description: "Federal and state licensing for producers, importers, and distributors",
    },
    {
      icon: Shield,
      title: "Regulatory Compliance",
      description: "Ongoing compliance counsel and regulatory strategy",
    },
    {
      icon: BookOpen,
      title: "Formulation Review",
      description: "Product formulation and ingredient compliance assessment",
    },
    {
      icon: Briefcase,
      title: "Business Transactions",
      description: "Contract review, negotiations, and transactional support",
    },
    {
      icon: Globe,
      title: "Import/Export",
      description: "International trade compliance and customs regulations",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive legal solutions tailored to the alcohol beverage and food industries
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-soft"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
