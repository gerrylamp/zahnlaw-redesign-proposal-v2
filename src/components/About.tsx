import { Scale, Users, FileCheck, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Scale,
      title: "Regulatory Expertise",
      description: "Navigate TTB, FDA, and state regulations with confidence",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "From multinationals to family startups, personalized service for all",
    },
    {
      icon: FileCheck,
      title: "Comprehensive Services",
      description: "Label approvals, compliance, licensing, and strategic counsel",
    },
    {
      icon: Award,
      title: "Industry Leaders",
      description: "Recognized expertise in alcohol beverage and food law",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Welcome to Lindsey Zahn P.C.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Lindsey Zahn P.C. is an alcohol beverage and food law firm representing wineries,
            breweries, distilleries, cideries, meaderies, importers, distributors, brand owners,
            and food manufacturers before the Alcohol and Tobacco Tax and Trade Bureau (TTB),
            the Food and Drug Administration (FDA), and various state regulators, including the
            New York State Liquor Authority (NYSLA).
          </p>
        </div>

        {/* Value Proposition */}
        <div className="max-w-4xl mx-auto text-center mb-16 p-8 bg-accent rounded-2xl">
          <p className="text-lg text-accent-foreground leading-relaxed">
            Our clients range from multinational food and beverage companies to small, family-owned
            startups. No matter your size, Lindsey Zahn P.C. will work with you to navigate the
            complex network of laws that govern one of the nation's most highly regulated industries.
            We empower clients and help them thrive in this ever-changing environment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-soft"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
