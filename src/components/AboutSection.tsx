import { motion } from "framer-motion";
import { Code2, Palette, Rocket, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-tested code that scales with your business.",
  },
  {
    icon: Palette,
    title: "Design-Driven",
    description: "Pixel-perfect implementations with a keen eye for UI/UX details.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimized applications with fast load times and smooth interactions.",
  },
  {
    icon: Zap,
    title: "Modern Stack",
    description: "Leveraging the latest frameworks and tools for cutting-edge solutions.",
  },
];

const techStack = [
  "React", "TypeScript", "Node.js", "Next.js", "PostgreSQL",
  "Tailwind CSS", "AWS", "Docker", "GraphQL", "Python",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">About Me</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Turning ideas into reality</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <img
                src="https://img.vibestack.site/s/developer%20workspace%20dark/600/400"
                alt="Developer workspace with monitors and code"
                loading="lazy"
                className="rounded-xl border border-border w-full object-cover aspect-[3/2]"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer based in San Francisco with 5+ years of experience
                building web applications that are fast, accessible, and delightful to use.
                I specialize in React ecosystems and Node.js backends, with a passion for
                creating seamless user experiences.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open-source projects,
                writing technical articles, or exploring the latest in web technologies.
                I believe great software is built at the intersection of solid engineering
                and thoughtful design.
              </p>
            </div>

            {/* Tech stack pills */}
            <div className="mt-8">
              <h3 className="text-sm font-medium text-foreground mb-3">Tech I work with</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground border border-border hover:border-primary/40 hover:text-primary transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="bg-card border-border hover:border-primary/30 transition-colors h-full">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon size={20} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
