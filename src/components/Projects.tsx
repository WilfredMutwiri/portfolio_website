import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";
import greatachievers from "@/assets/greatachievers.webp";
import fithub from "@/assets/fithub.webp";
import fuelmate from "@/assets/fuelmate.png";
import wakeandshine from "@/assets/wakeandshine.png";
import squidlight from "@/assets/squidlight.png";
import Kamuganka from "@/assets/Kamuganka.png";
import beachlife from "@/assets/beachlife.png";

const featuredProjects = [
  {
    title: "Great Achievers Virtual Academy",
    category: "Full-stack EdTech platform",
    description:
      "A virtual academy for Kenyan learners from Grade 3 to Form 4, combining live online classes with mentorship, counselling and parenting coaching. It has a public website and a portal with separate dashboards for admins, teachers and families.",
    features: [
      "Role-based portal: Super Admin, Teacher and Family dashboards",
      "Holiday class enrollment with M-Pesa Paybill payments",
      "Learning materials, timetables and class links for learners",
      "Counselling appointment booking and confidential concern reporting",
      "In-app messaging, notifications, SMS and email",
      "JWT auth with refresh cookies and password reset by email",
    ],
    image: greatachievers,
    technologies: ["React", "TypeScript", "Vite", "Django", "DRF", "PostgreSQL", "M-Pesa", "Brevo"],
    demoUrl: "https://greatachievers.co.ke/",
  },
  {
    title: "FitHub Gym Management SaaS",
    category: "Multi-tenant SaaS",
    description:
      "A workspace for gym owners to automate operations, track revenue and grow. Each role gets its own dashboard: owners and admins see revenue and attendance, trainers manage their clients, and members track their own progress.",
    features: [
      "Role-based access with admin, trainer and member dashboards",
      "Flexible subscriptions, billing and payments",
      "Financial intelligence: revenue and expense tracking",
      "Automated approvals and smart push and email notifications",
      "Attendance, scheduling, workout programs and streaks",
      "Advanced analytics and AI-powered recommendations",
    ],
    image: fithub,
    technologies: ["React", "TypeScript", "Django", "DRF", "PostgreSQL", "Redis", "OpenAI", "Figma"],
    demoUrl: "https://fithubke.co.ke/welcome",
  },
];

const projects = [
  {
    title: "SquidLight Solar Africa",
    description: "Corporate website and product showcase for a solar energy company.",
    image: squidlight,
    technologies: ["React", "Tailwind CSS"],
    demoUrl: "https://squidlight.vercel.app/",
  },
  {
    title: "Beach Life Fitness",
    description: "Website for Beach Life Fitness Gym showing its services, classes and memberships.",
    image: beachlife,
    technologies: ["React", "Tailwind CSS"],
    demoUrl: "https://beachlifefitness.co.ke/",
  },
  {
    title: "Fuel Mate Mobile App",
    description: "Emergency fuel ordering app that connects motorists to nearby stations.",
    image: fuelmate,
    technologies: ["React Native", "Express", "MongoDB", "Africa's Talking"],
    demoUrl: "https://drive.google.com/file/d/1lcA3n3JiVnJmLbVmkhbtRe0AFwmhYSTy/view?usp=sharing",
  },
  {
    title: "Kamuganka Community Platform",
    description: "Community website where the Kamuganka group's members engage and collaborate.",
    image: Kamuganka,
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    demoUrl: "http://kamuganka.vercel.app/",
  },
  {
    title: "Wake and Shine SHG",
    description: "Self-help group platform with clear information architecture and member content.",
    image: wakeandshine,
    technologies: ["React", "Express.js", "MongoDB", "Tailwind CSS"],
    demoUrl: "https://wakeandshine.co.ke/",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading
          label="Selected work"
          title="Products I've built and shipped"
          description="Full-stack platforms, SaaS products and websites built for real clients and users."
        />

        {/* Featured case studies */}
        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-80px" }}
              className="surface group overflow-hidden"
            >
              <div className={cn("grid lg:grid-cols-2", index % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center border-b lg:border-b-0 lg:border-r bg-muted p-4 sm:p-6"
                  aria-label={`Open ${project.title}`}
                >
                  <div className="w-full overflow-hidden rounded-lg border">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                </a>

                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-md border bg-background/60 px-2 py-0.5 text-xs text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 lg:mt-auto lg:pt-8">
                    <Button variant="outline" className="group/btn" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        Visit live site
                        <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* More projects */}
        <h3 className="mt-20 mb-6 text-xl font-semibold">More projects</h3>
        {/* Auto-scrolling row: the list is rendered twice so the loop is seamless; hover pauses it */}
        <div className="marquee group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
          <div className="marquee-track flex w-max gap-5 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]">
            {[...projects, ...projects].map((project, index) => {
              const isCopy = index >= projects.length;
              return (
                <a
                  key={`${project.title}-${index}`}
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={isCopy || undefined}
                  tabIndex={isCopy ? -1 : undefined}
                  className="surface surface-hover group flex w-[340px] sm:w-[420px] shrink-0 flex-col overflow-hidden"
                >
                  <div className="relative h-56 sm:h-64 overflow-hidden border-b">
                    <img
                      src={project.image}
                      alt={isCopy ? "" : project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-md glass-effect opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="text-lg font-medium">{project.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                    <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <Button variant="outline" asChild>
            <a href="https://github.com/WilfredMutwiri" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              More on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
