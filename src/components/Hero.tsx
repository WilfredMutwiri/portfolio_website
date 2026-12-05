import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/hero-bg.jpg";

const stats = [
  { value: "2+", label: "Years building" },
  { value: "6", label: "Teams worked with" },
  { value: "7", label: "Live products" },
];

const socials = [
  { href: "https://github.com/WilfredMutwiri", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com/in/wilfred-mutwiri-ba3bb8236/", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:wilfredmutwiri20@gmail.com", label: "Email", icon: Mail },
];

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 sm:pt-40 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto w-11/12 md:w-10/12"
      >
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Full Stack Developer at Tekkstudio LLC
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold leading-[1.1]">
              Wilfred Mutwiri
            </h1>
            <p className="mt-4 text-xl sm:text-2xl text-muted-foreground leading-snug">
              I build web platforms, SaaS products and AI-powered tools that businesses run on.
            </p>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              I work with React, Django and AWS, from the database through to the interface. I also make
              motion graphics that help products reach their audience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#projects">
                  View my work
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Get in touch</a>
              </Button>
              <div className="flex items-center gap-1 sm:ml-2">
                {socials.map(({ href, label, icon: Icon }) => (
                  <Button key={label} variant="ghost" size="icon" asChild>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <img
            src={profileImage}
            alt="Wilfred Mutwiri"
            className="w-full max-w-[420px] aspect-[4/5] rounded-xl border object-cover object-[50%_35%] md:w-[340px] lg:w-[420px]"
          />
        </div>

        <div className="mt-16 grid grid-cols-3 border-y">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-6 ${i > 0 ? "border-l pl-4 sm:pl-6" : ""}`}>
              <p className="text-2xl sm:text-3xl font-semibold">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
