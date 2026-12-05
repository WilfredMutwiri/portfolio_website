import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto w-11/12 md:w-10/12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div>
            <p className="font-semibold">Wilfred Mutwiri</p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} · Full Stack Developer · Nairobi, Kenya
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {[
            { href: "https://github.com/WilfredMutwiri", label: "GitHub", icon: Github },
            { href: "https://www.linkedin.com/in/wilfred-mutwiri-ba3bb8236/", label: "LinkedIn", icon: Linkedin },
            { href: "mailto:wilfredmutwiri20@gmail.com", label: "Email", icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <Button key={label} variant="ghost" size="icon" asChild>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label}>
                <Icon className="h-4 w-4" />
              </a>
            </Button>
          ))}
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            variant="outline"
            size="icon"
            className="ml-2"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
