import { Link } from "react-router-dom";
import { ArrowRight, Code2, Layout, Palette, Rocket, Server, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Code2,
    title: "Website Development",
    description: "Custom websites built with modern technologies, optimized for speed, SEO, and user experience. From landing pages to complex web applications.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Cross-browser Compatible"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed with your users in mind. I create designs that not only look great but drive conversions and engagement.",
    features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
  },
  {
    icon: Server,
    title: "Web Applications",
    description: "Full-stack web applications with robust backends, secure authentication, and seamless integrations. Built to scale with your business.",
    features: ["Custom APIs", "Database Design", "Authentication", "Cloud Deployment"],
  },
  {
    icon: Layout,
    title: "Business Websites",
    description: "Professional websites for service businesses and software companies. Designed to showcase your brand and convert visitors into customers.",
    features: ["Brand Integration", "Content Strategy", "Lead Generation", "Analytics Setup"],
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Mobile-first approach ensuring your website looks and works perfectly on all devices, from smartphones to large desktop monitors.",
    features: ["Mobile Optimization", "Touch-friendly", "Adaptive Layouts", "Performance Tuned"],
  },
  {
    icon: Rocket,
    title: "Performance Optimization",
    description: "Speed up your existing website with performance audits and optimizations. Faster sites mean better user experience and SEO rankings.",
    features: ["Speed Audit", "Code Optimization", "Image Compression", "Caching Strategy"],
  },
];

const Services = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-container section-padding">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="text-primary font-medium mb-4">Services</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            What I can do for you
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From concept to launch, I offer comprehensive web development and design 
            services tailored to your business needs. Every project is approached with 
            attention to detail and a focus on delivering real results.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container pb-20 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl border border-border hover:border-primary/30 bg-card transition-all duration-300 card-elevated animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-3 rounded-xl bg-secondary inline-block mb-6 group-hover:bg-primary/10 transition-colors">
                <service.icon size={28} className="text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container section-padding border-t border-border">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">How I Work</h2>
          <p className="text-muted-foreground text-lg">
            A streamlined process that ensures quality and efficiency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Discovery", description: "Understanding your goals, audience, and requirements through in-depth discussion." },
            { step: "02", title: "Design", description: "Creating wireframes and visual designs that align with your brand and objectives." },
            { step: "03", title: "Development", description: "Building your project with clean code, following best practices and modern standards." },
            { step: "04", title: "Launch", description: "Testing, optimizing, and deploying your project with ongoing support available." },
          ].map((item, index) => (
            <div
              key={item.step}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl font-bold text-secondary mb-4">{item.step}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container section-padding">
        <div className="bg-secondary rounded-3xl p-12 lg:p-16 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            Let's discuss your project and see how I can help bring your vision to life.
          </p>
          <Button asChild variant="hero" size="xl">
            <Link to="/contact">
              Start a Project
              <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
