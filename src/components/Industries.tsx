import wineImage from "@/assets/wine-sector.jpg";
import beerImage from "@/assets/beer-sector.jpg";
import spiritsImage from "@/assets/spirits-sector.jpg";
import ciderImage from "@/assets/cider-sector.jpg";

const Industries = () => {
  const sectors = [
    {
      title: "Wineries",
      image: wineImage,
      description: "Comprehensive legal services for wine producers, from vineyard to bottle",
    },
    {
      title: "Breweries",
      image: beerImage,
      description: "Expert counsel for craft breweries and large-scale beer production",
    },
    {
      title: "Distilleries",
      image: spiritsImage,
      description: "Navigate spirits regulations and licensing with confidence",
    },
    {
      title: "Cideries & Meaderies",
      image: ciderImage,
      description: "Specialized guidance for cider and mead producers",
    },
  ];

  return (
    <section id="industries" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Business Sectors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized legal expertise across the entire alcohol beverage industry
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-medium hover:shadow-soft transition-all duration-500 cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{sector.title}</h3>
                <p className="text-white/90 text-sm">{sector.description}</p>
              </div>

              {/* Static Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-secondary to-transparent p-6 group-hover:opacity-0 transition-opacity duration-500">
                <h3 className="text-2xl font-bold text-white">{sector.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
