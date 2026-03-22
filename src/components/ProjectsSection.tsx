import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "CloudSync Dashboard",
    description:
      "A real-time cloud infrastructure monitoring dashboard with live metrics, alerting, and team collaboration features. Built for DevOps teams managing multi-cloud environments.",
    image: "https://img.vibestack.site/s/dashboard%20dark%20analytics/600/400",
    tags: ["React", "TypeScript", "WebSocket", "D3.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Nomad Marketplace",
    description:
      "A peer-to-peer marketplace for digital nomads to find co-working spaces, accommodation, and local experiences. Features real-time chat and booking system.",
    image: "https://img.vibestack.site/s/marketplace%20app%20modern/600/400",
    tags: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Pulse Fitness",
    description:
      "An AI-powered fitness tracking app that generates personalized workout plans and nutrition guides. Integrates with wearable devices for real-time health data.",
    image: "https://img.vibestack.site/s/fitness%20app%20mobile/600/400",
    tags: ["React Native", "Node.js", "MongoDB", "TensorFlow"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "DevFlow CLI",
    description:
      "An open-source command-line tool that automates development workflows — from scaffolding projects to deploying containers. Used by 2,000+ developers.",
    image: "https://img.vibestack.site/s/terminal%20code%20dark/600/400",
    tags: ["Go", "Docker", "GitHub Actions", "CLI"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Projects</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Featured Work</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A selection of projects I've built — from full-stack web apps to developer tools.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-card border-border hover:border-primary/30 transition-all group overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                </div>
                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={14} /> Code
                      </a>
                    </Button>
                    <Button size="sm" className="gap-2" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
