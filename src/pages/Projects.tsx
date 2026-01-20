import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "EDS: Unichem Internal",
    category: "Internal System Company",
    image: "/projects/unichem.png",
    description: "Sistem internal komprehensif untuk manajemen data perusahaan Unichem.",
    tags: ["React", "Internal System", "Dashboard"],
    color: "from-blue-500/20 to-purple-500/20",
    link: "https://unichem.co.id" // Tambahkan link eksternal di sini
  },
  {
    id: 2,
    title: "U-APP: Unichem App",
    category: "Internal System Company",
    image: "/projects/unichem-app.png",
    description: "Aplikasi mobile internal untuk mendukung produktivitas karyawan Unichem.",
    tags: ["Mobile", "Flutter", "Business"],
    color: "from-blue-400/20 to-cyan-400/20",
    link: "https://play.google.com/store/apps/details?id=com.uci.uapp&pcampaignid=web_share"
  },
  {
    id: 3,
    title: "Bursopuri App",
    category: "App E-Commerce",
    image: "/projects/bursopuri.png",
    description: "Aplikasi e-commerce modern untuk pemesanan produk makanan dan kebutuhan harian.",
    tags: ["E-Commerce", "Mobile App", "UI/UX"],
    color: "from-red-500/20 to-orange-500/20",
    link: "https://bursopuri.id"
  },
  {
    id: 4,
    title: "RMA: Return Merchandise Authorization",
    category: "Internal System Company",
    image: "/projects/rma.png",
    description: "Sistem manajemen pengembalian barang (RMA) untuk DWP Group.",
    tags: ["Logistics", "Web Application", "Management"],
    color: "from-indigo-500/20 to-blue-500/20",
    link: "https://rma.dwp.id"
  },
  {
    id: 5,
    title: "Healu: Cold Pressed Juice",
    category: "Brand",
    image: "/projects/healu.png",
    description: "Website branding dan katalog produk untuk minuman kesehatan Cold Pressed Juice.",
    tags: ["Branding", "Landing Page", "Design"],
    color: "from-orange-400/20 to-yellow-400/20",
    link: "https://healu.id"
  },
];

// Pastikan kategori sesuai dengan kategori yang ada di data projects
const categories = ["All", "Internal System Company", "App E-Commerce", "Brand"];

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
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Selected Work</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Koleksi proyek pilihan yang telah saya kerjakan. Setiap proyek mewakili tantangan unik dan peluang untuk menciptakan solusi yang bermakna.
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
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden animate-fade-in-up block h-[400px]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* 1. Image Background */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay Gradient: Agar teks tetap terbaca jelas */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity`} />
                
                {/* Tint Warna sesuai Proyek (Optional) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-multiply opacity-30`} />
              </div>
              
              {/* 2. Content (Text) */}
              <div className="relative z-10 p-8 lg:p-10 h-full flex flex-col justify-end">
                <div className="flex justify-between items-start mb-auto">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-white border border-white/20">
                    {project.category}
                  </span>
                  <div className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1 border border-white/20">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
                
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-3 text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[10px] uppercase tracking-wider font-semibold text-white border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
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