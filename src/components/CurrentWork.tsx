import { motion } from "framer-motion";
import { BrainCircuit, Clapperboard, Dumbbell, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const currentProjects = [
  {
    icon: BrainCircuit,
    title: "AI products at Tekkstudio",
    company: "Full Stack Developer",
    description: "Building widgets, integrations and AI-powered tools that help businesses manage their websites and online presence.",
    technologies: ["React", "AWS Lambda", "DynamoDB", "AI"],
    status: "Active",
  },
  {
    icon: Dumbbell,
    title: "FitHub Gym Management SaaS",
    company: "Personal product · Live",
    description: "Growing FitHub with gyms in Kenya: new analytics, smarter notifications and AI recommendations for members.",
    technologies: ["React", "Django", "PostgreSQL", "OpenAI"],
    status: "Live",
  },
  {
    icon: Clapperboard,
    title: "Motion graphics for marketing",
    company: "Creative work",
    description: "Making product promo videos and animated social content for the products I build and for clients.",
    technologies: ["Remotion", "Motion Design", "Figma"],
    status: "Ongoing",
  },
  {
    icon: Wallet,
    title: "KikundiPay",
    company: "Personal project",
    description: "A group finance app for local savings communities (chamas) to track contributions and loans.",
    technologies: ["React Native", "Express.js", "MongoDB"],
    status: "Building",
  },
];

export function CurrentWork() {
  return (
    <section id="current-work" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading
          label="Now"
          title="What I'm working on"
          description="Active projects and where my attention is right now."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {currentProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="surface surface-hover p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <project.icon className="h-5 w-5 text-muted-foreground" />
                <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {project.status}
                </span>
              </div>
              <h3 className="mt-4 font-semibold">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.company}</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
