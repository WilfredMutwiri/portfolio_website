import { SectionHeading } from "@/components/SectionHeading";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript (ES6+)", "React Native", "Tailwind CSS", "JavaScript widgets", "Framer Motion"],
  },
  {
    title: "Backend",
    skills: ["Python", "Django", "Django REST Framework", "Node.js", "Express.js", "Auth & role-based access"],
  },
  {
    title: "AI & Automation",
    skills: ["OpenAI API", "LLM chatbots", "Prompt engineering", "AI recommendations", "Web crawling", "Workflow automation"],
  },
  {
    title: "Motion Graphics & Marketing",
    skills: ["Motion graphics", "Marketing content", "Remotion", "Product promo videos", "Social media ads"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS Lambda", "AWS CloudWatch", "Docker", "Linux (Ubuntu)", "Postman", "CI/CD", "Git / GitHub"],
  },
  {
    title: "Design",
    skills: ["Figma", "Wireframing", "Prototyping", "Responsive interface design"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading
          label="Skills"
          title="What I work with"
          description="The tools I use to design, build, ship and market software."
        />

        <dl className="divide-y border-y">
          {skillCategories.map((category) => (
            <div key={category.title} className="grid gap-3 py-5 sm:grid-cols-[240px_1fr] sm:gap-8">
              <dt className="font-medium">{category.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="rounded-md border px-2.5 py-1 text-sm text-muted-foreground">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
