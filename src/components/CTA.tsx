import { Button } from "@/components/ui/button";
import { Mail, Phone, ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Navigate Your Regulatory Challenges?
          </h2>
          <p className="text-xl text-white/90 mb-12">
            Let's discuss how we can help your business thrive in the complex world of
            alcohol beverage and food law.
          </p>

          {/* Contact Options */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-sm text-white/80">Call Us</div>
                <a href="tel: (555) 123-4567" className="font-semibold">(555) 123-4567</a>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-white/30" />

            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-sm text-white/80">Email Us</div>
                <a href="mailto: info@zahnlawpc.com" className="font-semibold">info@zahnlawpc.com</a>
              </div>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 shadow-medium text-lg px-8 py-6"
          >
            Schedule a Consultation
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
