import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Application",
    description: "A full-featured online store with cart, checkout, and payment integration.",
    tags: ["React", "Node.js", "Stripe"],
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    category: "UI/UX Design",
    description: "Analytics dashboard for a B2B software company with real-time data visualization.",
    tags: ["Figma", "React", "D3.js"],
    color: "from-green-500/20 to-teal-500/20",
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Website Design",
    description: "Personal brand website for a creative professional with custom animations.",
    tags: ["Next.js", "Tailwind", "Framer"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    id: 4,
    title: "Mobile Banking App",
    category: "UI/UX Design",
    description: "Complete redesign of a mobile banking experience focused on accessibility.",
    tags: ["Figma", "User Research", "Prototyping"],
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    id: 5,
    title: "Real Estate Platform",
    category: "Web Application",
    description: "Property listing and management system with advanced search and filtering.",
    tags: ["React", "PostgreSQL", "Maps API"],
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    id: 6,
    title: "Restaurant Website",
    category: "Website Design",
    description: "Modern website for a fine dining restaurant with online reservation system.",
    tags: ["Next.js", "Tailwind", "Sanity"],
    color: "from-amber-500/20 to-yellow-500/20",
  },
];

const categories = ["All", "Web Application", "UI/UX Design", "Website Design"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-container section-padding">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="text-primary font-medium mb-4">Portfolio</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Selected Work
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A curated collection of projects I've worked on. Each project represents 
            a unique challenge and an opportunity to create something meaningful.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="section-container pb-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-container pb-20 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
              
              {/* Content */}
              <div className="relative p-8 lg:p-10 h-full min-h-[320px] flex flex-col">
                <div className="flex justify-between items-start mb-auto">
                  <span className="text-sm font-medium text-muted-foreground">
                    {project.category}
                  </span>
                  <div className="p-2 rounded-full bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
                
                <div className="mt-auto">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-background/50 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container section-padding border-t border-border">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Want to work together?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            I'm always open to discussing new projects and creative ideas. 
            Let's create something amazing together.
          </p>
          <Button asChild variant="hero" size="xl">
            <Link to="/contact">
              Start a Conversation
              <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Projects;
