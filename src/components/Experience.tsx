import { motion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Tekkstudio LLC",
    location: "Remote, USA",
    period: "Jan 2026 – Present",
    current: true,
    points: [
      "Build and maintain JavaScript widgets and frontend integrations for client-facing web applications.",
      "Contribute to AI-powered products that help businesses manage their websites and online presence.",
      "Debug issues across the stack using API troubleshooting and AWS CloudWatch log analysis.",
      "Work with developers and product stakeholders to ship, test and improve features.",
    ],
    technologies: ["JavaScript", "React", "AWS Lambda", "DynamoDB", "CloudWatch", "AI Integration"],
  },
  {
    title: "Backend Developer",
    company: "ZolaTap Technologies",
    location: "Hybrid, Kenya",
    period: "Apr 2025 – Dec 2025",
    points: [
      "Built and maintained RESTful APIs with Django REST Framework and PostgreSQL for a student career platform.",
      "Debugged API failures, optimised SQL queries and validated endpoints with Postman.",
      "Worked with frontend developers on integrations, documentation and implementation planning.",
    ],
    technologies: ["Python", "Django", "DRF", "PostgreSQL", "Docker", "Postman"],
  },
  {
    title: "Website Development Intern",
    company: "Design Hub Ltd",
    location: "Hybrid, Kenya",
    period: "Sep 2025 – Nov 2025",
    points: [
      "Built and maintained responsive websites with HTML, CSS, JavaScript and WordPress.",
      "Fixed layout, functionality and usability issues together with designers and stakeholders.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
  },
  {
    title: "Frontend & Mobile Developer",
    company: "SwapSpace",
    location: "Remote, Dubai",
    period: "Nov 2024 – Mar 2025",
    points: [
      "Built features and reusable components for a real estate mobile app in React Native.",
      "Connected the app's screens to backend services through REST APIs and fixed performance issues before releases.",
    ],
    technologies: ["React Native", "JavaScript", "NativeWind", "REST APIs"],
  },
  {
    title: "Backend Development Intern",
    company: "Abetec Hub",
    location: "Remote, Kenya",
    period: "Nov 2024 – Jan 2025",
    points: ["Supported backend development for an EdTech platform, including Moodle integration and data workflows."],
    technologies: ["PHP", "MySQL", "Moodle"],
  },
  {
    title: "Web Development Intern",
    company: "Vabrise Technologies",
    location: "Remote, Kenya",
    period: "Jul 2024 – Nov 2024",
    points: ["Built frontend and backend features for an e-commerce platform."],
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
  },
];

const certifications = [
  { name: "Data Protection Course", issuer: "CIPIT, Strathmore University" },
  { name: "Artificial Intelligence Training", issuer: "ICT Authority of Kenya" },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading
          label="Experience"
          title="Where I've worked"
          description="Roles across product companies, agencies and startups in Kenya, Dubai and the USA."
        />

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* Timeline */}
          <ol className="relative border-l border-border ml-3">
            {experiences.map((item, index) => (
              <motion.li
                key={`${item.company}-${item.period}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative pl-8 pb-10 last:pb-0"
              >
                <span
                  className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${
                    item.current ? "bg-emerald-500" : "bg-muted-foreground/40"
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
                    <span className="font-medium">{item.company}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="rounded-md border bg-background/60 px-2 py-0.5 text-xs text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Education & certifications */}
          <div className="space-y-4 lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="surface p-6"
            >
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <GraduationCap className="h-4 w-4" />
                Education · 2021 – 2025
              </p>
              <h3 className="mt-3 font-semibold">BSc. Software Engineering</h3>
              <p className="text-sm">University of Eastern Africa, Baraton</p>
              <p className="mt-2 text-sm text-muted-foreground">Second Class Honours (Upper Division)</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="surface p-6"
            >
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Award className="h-4 w-4" />
                Certifications
              </p>
              <ul className="mt-3 space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
