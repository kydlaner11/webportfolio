import { Link } from "react-router-dom";
import { ArrowRight, Award, Coffee, Heart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { C } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="aspect-[4/5] rounded-3xl bg-secondary overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
              {/* Video Element */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src="/public/about.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Overlay Gradient (Optional: agar teks/elemen lain tetap terlihat jelas) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl card-elevated">
              <p className="text-4xl font-bold text-primary">5+</p>
              <p className="text-sm text-muted-foreground">Years of Experience</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <p className="text-primary font-medium mb-2">About Me</p>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                I build digital products that solve real problems
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hi, I’m Ren. (Mickael Renaldy)
                I’m a full-stack developer who started with code, grew curious about web design, and is now learning the business side of digital products.
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              I’m born in 2003, based in Indonesia. I learn best by doing, not by reading too much. I like things that feel real—code, music, sport, travel, hiking. 
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Zap, label: "Fast Delivery" },
                { icon: Heart, label: "User-Focused" },
                { icon: Award, label: "Quality First" },
                { icon: Coffee, label: "Always Learning" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                Work With Me
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-container section-padding border-t border-border">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            "React", "TypeScript", "Node.js", "Next.js",
            "Tailwind CSS", "PostgreSQL", "MongoDB", "AWS",
            "Figma", "Git", "Docker", "REST APIs"
          ].map((skill, index) => (
            <div
              key={skill}
              className="p-4 rounded-xl bg-secondary/50 text-center font-medium hover:bg-secondary transition-colors animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Journey Section */}
      <section className="section-container section-padding">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">My Journey</h2>
          <p className="text-muted-foreground text-lg">
            A quick look at my professional path
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {[
            {
              year: "2025 - Present",
              company: "PT. Unichem Candi Indonesia",
              title: "Full-Stack Developer",
              description: "Leading development teams and building scalable web applications for enterprise clients.",
            },
            {
              year: "2024 - 2024",
              company: "PT. Dutakom Wibawa Putra (D~NET)",
              title: "Frontend Developer (Internship)",
              description: "Specialized in React development and UI/UX implementation for startups.",
            },
            {
              year: "2017 - 2024",
              company: "Contract Work",
              title: "Freelance Developer",
              description: "Started my career learning the fundamentals of web development and design.",
            },
          ].map((item, index) => (
            <div
              key={item.year}
              className="flex gap-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-32 flex-shrink-0">
                <p className="text-sm font-medium text-primary">{item.year}</p>
              </div>
              <div className="flex-1 pb-8 border-l border-border pl-6 relative">
                <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary" />
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <h2 className="text-lg font-semibold text-primary mb-2">{item.company}</h2>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
