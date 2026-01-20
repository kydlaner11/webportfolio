import { Link } from "react-router-dom";
import { ArrowRight, Code2, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium">
              <Sparkles size={16} className="text-primary" />
              <span>Available for new projects</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              Full-Stack<br />
              Developer &<br />
              <span className="text-gradient">Designer</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              I craft digital experiences that are beautiful, functional, and built to scale. 
              Let's turn your vision into reality.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/projects">
                  View My Work
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
          
          {/* Right Content - Abstract Visual */}
          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-square">
              {/* Decorative Elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl" />
              <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl" />
              
              {/* Central Floating Image with Pop-out Effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 flex items-center justify-center">
                
                {/* 1. Lingkaran Belakang (Border Dashed) */}
                <div className="absolute w-64 h-64 border-2 border-dashed border-primary/30 rounded-full animate-[spin_20s_linear_infinite]" />
                
                {/* 2. Container Foto Utama */}
                <div className="relative w-64 h-64">
                  {/* Background Lingkaran Biru/Putih */}
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-background rounded-full border-4 border-background shadow-2xl" />
                  
                  {/* Fotonya: Kita buat ukurannya lebih besar dari container agar bisa "keluar" */}
                  <img 
                    src="/hero.png" 
                    alt="Profile" 
                    className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[120%] max-w-none h-auto z-10 
                              drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)] animate-float"
                    style={{ 
                      // Teknik mask-image agar bagian bawah terpotong lingkaran, tapi atas bebas
                      maskImage: 'linear-gradient(to bottom, black 0%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(circle at center 40%, black 50%, transparent 50.5%)',
                      maskPosition: 'bottom'
                    }}
                  />
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute top-10 right-10 p-6 bg-card rounded-2xl card-elevated z-20 animate-float" style={{ animationDelay: "1s" }}>
                <Code2 size={32} className="text-primary mb-2" />
                <p className="font-semibold">Clean Code</p>
              </div>
              
              <div className="absolute bottom-20 left-10 p-6 bg-card rounded-2xl card-elevated z-20 animate-float">
                <Palette size={32} className="text-primary mb-2" />
                <p className="font-semibold">Modern Design</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="section-container section-padding border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {[
            { number: "5+", label: "Years Experience" },
            { number: "50+", label: "Projects Completed" },
            { number: "30+", label: "Happy Clients" },
            { number: "100%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div 
              key={stat.label} 
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-4xl lg:text-5xl font-bold mb-2">{stat.number}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* Services Preview */}
      <section className="section-container section-padding">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">What I Do</h2>
          <p className="text-muted-foreground text-lg">
            From concept to deployment, I handle every aspect of building your digital product.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Web Development",
              description: "Building fast, responsive, and scalable web applications with modern technologies.",
            },
            {
              title: "UI/UX Design",
              description: "Creating intuitive and beautiful interfaces that users love to interact with.",
            },
            {
              title: "Full-Stack Solutions",
              description: "End-to-end development from database design to frontend implementation.",
            },
          ].map((service, index) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl bg-secondary/50 hover:bg-secondary transition-colors group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container section-padding">
        <div className="bg-foreground text-background rounded-3xl p-12 lg:p-20 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to start your project?
          </h2>
          <p className="text-background/70 text-lg max-w-2xl mx-auto mb-10">
            Let's discuss how we can work together to bring your ideas to life. 
            I'm always excited to take on new challenges.
          </p>
          <Button asChild size="xl" className="bg-background text-foreground hover:bg-background/90">
            <Link to="/contact">
              Let's Talk
              <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
