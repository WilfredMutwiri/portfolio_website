import { SectionHeading } from "@/components/SectionHeading";

const highlights = [
  {
    title: "End-to-end delivery",
    description: "From database design and APIs to responsive interfaces and deployment.",
  },
  {
    title: "AI integration",
    description: "LLM chatbots, recommendations and crawlers built into real products.",
  },
  {
    title: "Ship and iterate",
    description: "Clear milestones, frequent releases and steady improvement after launch.",
  },
  {
    title: "Client focused",
    description: "Working closely with founders, schools and businesses to turn their needs into software.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading label="About" title="Engineering with a product mindset" />

        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a full stack developer at <span className="text-foreground">Tekkstudio LLC</span>, where I build
              widgets, integrations and AI-powered products that help businesses manage their websites and online
              presence.
            </p>
            <p>
              I also build complete platforms for clients, from a gym management SaaS to a virtual academy with
              role-based portals and M-Pesa payments. I care about clean code, predictable delivery and work that makes
              a real difference to the business.
            </p>
            <p>Outside of code, I make motion graphics and product videos for the things I build.</p>
          </div>

          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="border-t pt-4">
                <dt className="font-medium">{item.title}</dt>
                <dd className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
