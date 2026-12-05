import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/SectionHeading";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    lines: [{ value: "wilfredmutwiri20@gmail.com", href: "mailto:wilfredmutwiri20@gmail.com" }],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [
      { value: "+254 745 567 568", href: "tel:+254745567568" },
      { value: "+254 115 651 863", href: "tel:+254115651863" },
    ],
  },
  {
    icon: MapPin,
    title: "Location",
    lines: [{ value: "Nairobi, Kenya · Open to remote", href: null }],
  },
];

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/WilfredMutwiri" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/wilfred-mutwiri-ba3bb8236/" },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 border-t">
      <div className="mx-auto w-11/12 md:w-10/12">
        <SectionHeading
          label="Contact"
          title="Let's work together"
          description="Open to full stack roles, freelance projects and collaborations. Tell me what you're working on."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((info) => (
              <div key={info.title} className="surface flex items-start gap-4 p-5">
                <info.icon className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{info.title}</p>
                  {info.lines.map((line) =>
                    line.href ? (
                      <a
                        key={line.value}
                        href={line.href}
                        className="block truncate font-medium hover:underline underline-offset-4"
                      >
                        {line.value}
                      </a>
                    ) : (
                      <p key={line.value} className="font-medium">
                        {line.value}
                      </p>
                    ),
                  )}
                </div>
              </div>
            ))}

            <div className="surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Find me online</p>
              <div className="mt-3 flex gap-2">
                {socialLinks.map((social) => (
                  <Button key={social.label} variant="outline" size="sm" asChild>
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <social.icon className="mr-2 h-4 w-4" />
                      {social.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="surface p-6 sm:p-8"
          >
            <h3 className="text-xl font-semibold">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">I usually reply within a day.</p>
            <form action="https://formspree.io/f/xblkzbqv" method="POST" className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your full name" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" name="email" placeholder="you@example.com" required className="bg-background" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" placeholder="Project inquiry" required className="bg-background" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Share the project scope, timeline and goals."
                  rows={5}
                  className="resize-none bg-background"
                  required
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                <Send className="mr-2 h-4 w-4" />
                Send message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
