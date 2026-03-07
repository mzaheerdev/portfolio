"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const year = new Date().getFullYear();
  const { toast } = useToast();

  const handleCopy = (text: string, type: "Email" | "Phone") => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast({
          title: `${type} Copied`,
          description: `${text} has been copied to your clipboard.`,
        });
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
        toast({
          title: "Failed to Copy",
          description: `Could not copy ${type.toLowerCase()} to clipboard.`,
          variant: "destructive",
        });
      });
  };

  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Logo />
            <div className="mt-2 flex flex-col sm:flex-row sm:gap-4 text-sm text-muted-foreground justify-center md:justify-start">
              <button
                onClick={() => handleCopy("mzaheerkhan000@gmail.com", "Email")}
                className="flex items-center gap-2 hover:text-primary transition-colors justify-center"
              >
                <Mail size={16} />
                <span>mzaheerkhan000@gmail.com</span>
              </button>
              <button
                onClick={() => handleCopy("+923090851306", "Phone")}
                className="flex items-center gap-2 hover:text-primary transition-colors justify-center mt-1 sm:mt-0"
              >
                <Phone size={16} />
                <span>+92 309 0851306</span>
              </button>
            </div>
          </div>
          <div className="flex gap-4">
            <a
              href="https://github.com/mzaheerdev"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} />
            </a>
            <a
              href="https://pk.linkedin.com/in/mzaheerdev"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        <div className="mt-6 text-center text-sm text-muted-foreground border-t border-border pt-6">
          <p>&copy; {year} Muhammad Zaheer. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
